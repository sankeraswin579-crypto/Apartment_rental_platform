
import asyncio
import logging

from fastapi import APIRouter, Depends
from google import genai
from google.genai import errors

from ..config import settings
from ..deps import require_role
from ..schemas import DescribeIn

router = APIRouter()
logger = logging.getLogger(__name__)


# --------------------------------------------------
# Template fallback description
# --------------------------------------------------

def generate_template_description(data: DescribeIn) -> str:
    """Generate a deterministic fallback description."""

    keywords = ", ".join(data.keywords[:8])

    return (
        f"Discover this {data.bedrooms}-bedroom apartment in "
        f"{data.area}, {data.city}. "
        f"Offered at ₹{data.price:,} per month, this property "
        f"provides a practical option for renters looking in the area. "
        f"Key highlights include "
        f"{keywords or 'a convenient location'}. "
        "Contact the landlord to arrange a viewing and confirm availability."
    )


# --------------------------------------------------
# Gemini AI property description generator
# --------------------------------------------------

async def generate_gemini_description(data: DescribeIn) -> str:
    """Generate a property description using Google Gemini."""

    api_key = settings.gemini_api_key
    model = settings.gemini_model

    if not api_key:
        raise ValueError("Gemini API key is not configured.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
You are a professional apartment rental listing writer.

Generate an attractive, professional and engaging apartment
rental description using the supplied property information.

PROPERTY DETAILS:
- Bedrooms: {data.bedrooms}
- City: {data.city}
- Area: {data.area}
- Monthly rent: ₹{data.price}
- Keywords: {", ".join(data.keywords[:8])}

INSTRUCTIONS:
1. Write approximately 80-120 words.
2. Use professional and engaging language.
3. Highlight the supplied property details.
4. Do not invent amenities or facilities.
5. Do not invent distances or nearby landmarks.
6. Do not make unsupported claims.
7. Avoid repetitive sentences.
8. Return only the property description.
"""

    async with client.aio as async_client:

        for attempt in range(3):

            try:
                logger.info(
                    "Sending property description request to Gemini. "
                    "Model: %s | Attempt: %s/3",
                    model,
                    attempt + 1,
                )

                response = await asyncio.wait_for(
                    async_client.models.generate_content(
                        model=model,
                        contents=prompt,
                    ),
                    timeout=90,
                )

                description = (response.text or "").strip()

                if not description:
                    raise ValueError(
                        "Gemini returned an empty response."
                    )

                logger.info(
                    "Gemini successfully generated property description."
                )

                return description

            except (errors.ServerError, TimeoutError) as exc:

                # Retry temporary 503 errors and request timeouts.
                if (
                    isinstance(exc, errors.ServerError)
                    and exc.code != 503
                ):
                    raise

                if attempt < 2:

                    delay = 3 * (attempt + 1)

                    logger.warning(
                        "Gemini temporarily unavailable or timed out. "
                        "Retrying in %s seconds. Attempt %s/3",
                        delay,
                        attempt + 1,
                    )

                    await asyncio.sleep(delay)
                    continue

                logger.error(
                    "Gemini failed after three attempts."
                )

                raise

    raise RuntimeError(
        "Gemini generation failed after retries."
    )


# --------------------------------------------------
# FastAPI endpoint
# --------------------------------------------------

@router.post("/describe")
async def describe(
    data: DescribeIn,
    user=Depends(require_role("Landlord")),
):
    """Generate an apartment description using Gemini."""

    try:

        description = await generate_gemini_description(data)

        return {
            "description": description,
            "source": "gemini",
            "model": settings.gemini_model,
        }

    except Exception as exc:

        logger.exception(
            "Gemini description generation failed: %s",
            type(exc).__name__,
        )

        fallback_description = generate_template_description(data)

        return {
            "description": fallback_description,
            "source": "template_fallback",
            "message": (
                "Gemini is temporarily unavailable. "
                "Template description generated instead."
            ),
        }
