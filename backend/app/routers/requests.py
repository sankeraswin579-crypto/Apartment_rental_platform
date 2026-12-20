from fastapi import APIRouter, Depends, HTTPException
from datetime import datetime, timezone
from ..db import db
from ..deps import current_user, require_role, oid
from ..schemas import RentalRequestIn, DecisionIn

router = APIRouter()

@router.post("", status_code=201)
async def create_request(data: RentalRequestIn, user=Depends(require_role("Tenant"))):
    prop = await db.properties.find_one({"_id": oid(data.property_id), "is_available": True})
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    doc = {"property_id": prop["_id"], "tenant_id": user["_id"], "message": data.message,
           "status": "Pending", "created_at": datetime.now(timezone.utc), "decided_at": None}
    try:
        result = await db.rental_requests.insert_one(doc)
    except Exception:
        raise HTTPException(status_code=409, detail="You have already requested this property")
    return {"id": str(result.inserted_id), "status": "Pending"}

@router.get("/my-properties")
async def landlord_requests(user=Depends(require_role("Landlord"))):
    owned = [p["_id"] async for p in db.properties.find({"owner_id": user["_id"]}, {"_id": 1})]
    rows = [r async for r in db.rental_requests.find({"property_id": {"$in": owned}})]
    output = []
    for row in rows:
        tenant = await db.users.find_one({"_id": row["tenant_id"]}, {"name": 1})
        prop = await db.properties.find_one({"_id": row["property_id"]}, {"title": 1})
        output.append({"id": str(row["_id"]), "status": row["status"], "message": row["message"],
                       "tenant_name": tenant.get("name", "Tenant") if tenant else "Tenant",
                       "property_title": prop.get("title", "Property") if prop else "Property"})
    return {"items": output}

@router.patch("/{request_id}")
async def decide_request(request_id: str, data: DecisionIn, user=Depends(require_role("Landlord"))):
    row = await db.rental_requests.find_one({"_id": oid(request_id)})
    if not row:
        raise HTTPException(status_code=404, detail="Request not found")
    prop = await db.properties.find_one({"_id": row["property_id"]})
    if not prop or prop["owner_id"] != user["_id"]:
        raise HTTPException(status_code=404, detail="Request not found")
    if row["status"] != "Pending":
        raise HTTPException(status_code=409, detail="Request already decided")
    result = await db.rental_requests.update_one(
        {"_id": row["_id"], "status": "Pending"},
        {"$set": {"status": data.status, "decided_at": datetime.now(timezone.utc)}}
    )
    if result.modified_count != 1:
        raise HTTPException(status_code=409, detail="Request already decided")
    if data.status == "Accepted":
        await db.properties.update_one({"_id": prop["_id"], "is_available": True}, {"$set": {"is_available": False}})
    return {"id": request_id, "status": data.status}
