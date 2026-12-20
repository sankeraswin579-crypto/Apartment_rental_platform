from fastapi import APIRouter, Depends, Query
from datetime import datetime, timezone
from ..db import db
from ..deps import current_user, require_role
from ..schemas import PropertyIn

router = APIRouter()

def serialize(doc):
    return {"id": str(doc["_id"]), "title": doc["title"], "description": doc["description"],
            "city": doc["city"], "area": doc["area"], "price": doc["price"],
            "bedrooms": doc["bedrooms"], "tags": doc.get("tags", []),
            "owner_id": str(doc["owner_id"]), "is_available": doc["is_available"]}

@router.get("")
async def list_properties(skip: int = Query(0, ge=0), limit: int = Query(8, ge=1, le=50)):
    cursor = db.properties.find({"is_available": True}, {"owner_id": 1, "title": 1, "description": 1,
        "city": 1, "area": 1, "price": 1, "bedrooms": 1, "tags": 1, "is_available": 1}).skip(skip).limit(limit)
    items = [serialize(x) async for x in cursor]
    return {"items": items, "count": len(items), "skip": skip, "limit": limit}

@router.post("", status_code=201)
async def create_property(data: PropertyIn, user=Depends(require_role("Landlord"))):
    doc = data.model_dump()
    doc.update({"owner_id": user["_id"], "is_available": True, "created_at": datetime.now(timezone.utc)})
    result = await db.properties.insert_one(doc)
    doc["_id"] = result.inserted_id
    return serialize(doc)

@router.get("/recommended")
async def recommended(user=Depends(require_role("Tenant"))):
    # Simple transparent cold-start/popularity baseline.
    pipeline = [{"$match": {"status": "Accepted"}}, {"$group": {"_id": "$property_id", "score": {"$sum": 1}}}]
    popularity = {str(x["_id"]): x["score"] async for x in db.rental_requests.aggregate(pipeline)}
    props = [serialize(p) async for p in db.properties.find({"is_available": True}).limit(50)]
    props.sort(key=lambda p: popularity.get(p["id"], 0), reverse=True)
    return {"items": props[:3], "method": "accepted-request popularity baseline"}
