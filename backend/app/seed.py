import asyncio
from datetime import datetime, timezone
from .db import db, client, ensure_indexes
from .security import hash_password

async def seed():
    await ensure_indexes()
    await db.users.delete_many({"email": {"$in": ["landlord@example.com", "tenant@example.com"]}})
    landlord = {"name": "Demo Landlord", "email": "landlord@example.com",
                "password_hash": hash_password("Landlord123!"), "role": "Landlord",
                "is_active": True, "created_at": datetime.now(timezone.utc)}
    tenant = {"name": "Demo Tenant", "email": "tenant@example.com",
              "password_hash": hash_password("Tenant123!"), "role": "Tenant",
              "is_active": True, "created_at": datetime.now(timezone.utc)}
    l = await db.users.insert_one(landlord)
    await db.users.insert_one(tenant)
    await db.properties.delete_many({"owner_id": l.inserted_id})
    samples = [
        ("Modern 2BHK Apartment", "Bright apartment close to shops and transit.", "Kochi", "Kakkanad", 18000, 2),
        ("Compact City Flat", "Well-maintained flat with a practical layout.", "Kochi", "Edappally", 14500, 1),
        ("Family Apartment", "Spacious home suitable for a small family.", "Kochi", "Thrippunithura", 22000, 3),
        ("Sunny Studio", "Simple studio apartment in a connected neighbourhood.", "Kochi", "Palarivattom", 11000, 1),
        ("Garden View Home", "Comfortable apartment near local amenities.", "Kochi", "Vyttila", 19500, 2),
        ("Quiet 2BHK", "Quiet residential apartment with good natural light.", "Aluva", "Companypady", 15000, 2),
        ("Premium Apartment", "Modern interiors and convenient access to main roads.", "Kochi", "Kaloor", 26000, 3),
        ("Budget Rental", "Affordable rental option for working professionals.", "Kochi", "Kalamassery", 9000, 1),
    ]
    await db.properties.insert_many([{"title": t, "description": d, "city": c, "area": a, "price": p,
        "bedrooms": b, "tags": ["apartment", "rental"], "owner_id": l.inserted_id,
        "is_available": True, "created_at": datetime.now(timezone.utc)} for t,d,c,a,p,b in samples])
    print("Seed complete.")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed())
