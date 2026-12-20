import certifi
from motor.motor_asyncio import AsyncIOMotorClient
from .config import settings

client = AsyncIOMotorClient(
    settings.mongodb_url,
    tls=True,
    tlsCAFile=certifi.where(),
    serverSelectionTimeoutMS=15000,
    connectTimeoutMS=15000
)

db = client[settings.database_name]


async def ensure_indexes():
    # Verify database connectivity before creating indexes.
    await db.command("ping")

    await db.users.create_index("email", unique=True)

    await db.properties.create_index([
        ("city", 1),
        ("is_available", 1)
    ])

    await db.properties.create_index([
        ("title", "text"),
        ("description", "text")
    ])

    await db.properties.create_index("owner_id")

    await db.rental_requests.create_index([
        ("property_id", 1),
        ("tenant_id", 1)
    ], unique=True)

    await db.rental_requests.create_index([
        ("property_id", 1),
        ("status", 1)
    ])