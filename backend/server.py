import asyncio
import os
import logging
import secrets
import time
from collections import defaultdict, deque
from contextlib import suppress
from pathlib import Path
from datetime import datetime, timedelta, timezone
from html import escape
from typing import Annotated, List, Optional

from bson import ObjectId
from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, Header, HTTPException, Request
from fastapi.responses import FileResponse
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import AliasChoices, BaseModel, BeforeValidator, ConfigDict, EmailStr, Field
from pymongo import DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]
ADMIN_PASSCODE = os.environ['ADMIN_PASSCODE']
OWNER_EMAIL = os.environ['OWNER_EMAIL']
OWNER_BROCHURE_TOKEN = os.environ['OWNER_BROCHURE_TOKEN']
BROCHURE_FILE = ROOT_DIR / "files" / "NIW-Company-Brochure.pdf"

from emailer import EMAIL_FROM_NAME, send_email  # noqa: E402

INDEXES: dict[str, list[IndexModel]] = {
    "inquiries": [IndexModel([("created_at", DESCENDING)], name="created_at_desc")],
    "brochure_requests": [IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
                          IndexModel([("token", 1)], name="token_idx")],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s): %s", collection, exc)


PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: Optional[PyObjectId] = Field(default=None, validation_alias=AliasChoices("_id", "id"))

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls.model_validate(doc)

    def to_mongo(self) -> dict:
        data = self.model_dump(exclude_none=True)
        data.pop("id", None)
        return data


class InquiryCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    company_name: str = Field(min_length=1, max_length=160)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=30)
    service_interest: str = Field(min_length=2, max_length=80)
    facility_location: str = Field(default="", max_length=160)
    message: str = Field(min_length=5, max_length=3000)


class Inquiry(BaseDocument, InquiryCreate):
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


app = FastAPI()
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "National Industrial Works API"}


@api_router.post("/inquiries", response_model=Inquiry)
async def create_inquiry(payload: InquiryCreate):
    inquiry = Inquiry(**payload.model_dump())
    result = await db.inquiries.insert_one(inquiry.to_mongo())
    inquiry.id = str(result.inserted_id)
    return inquiry


@api_router.get("/inquiries", response_model=List[Inquiry])
async def list_inquiries(x_admin_key: str = Header(default="")):
    if not secrets.compare_digest(x_admin_key, ADMIN_PASSCODE):
        raise HTTPException(status_code=401, detail="Invalid passcode")
    docs = await db.inquiries.find().sort("created_at", -1).to_list(500)
    return [Inquiry.from_mongo(d) for d in docs]


class BrochureRequestCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=6, max_length=30)
    company_name: str = Field(min_length=1, max_length=160)
    email: EmailStr
    service_interest: str = Field(min_length=2, max_length=80)
    facility_location: str = Field(min_length=2, max_length=160)


class BrochureRequest(BaseDocument, BrochureRequestCreate):
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    email_status: str = "pending"


_RATE: dict[str, deque] = defaultdict(deque)


def _rate_limit(ip: str, limit: int = 5, window: int = 600) -> None:
    now, q = time.time(), _RATE[ip]
    while q and now - q[0] > window:
        q.popleft()
    if len(q) >= limit:
        raise HTTPException(429, "Too many requests, please try again in a few minutes")
    q.append(now)


def _lead_email_html(r: BrochureRequestCreate) -> str:
    rows = [("Name", r.full_name), ("Mobile", r.phone), ("Company", r.company_name), ("Email", r.email),
            ("Required service", r.service_interest), ("Site location", r.facility_location)]
    cells = "".join(
        f'<tr><td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#5b616e;font-size:13px;width:160px">{k}</td>'
        f'<td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#08090b;font-size:15px;font-weight:600">{escape(v)}</td></tr>'
        for k, v in rows)
    return (
        '<table role="presentation" width="100%" style="background:#f4f5f7;padding:24px 0"><tr><td align="center">'
        '<table role="presentation" width="600" style="background:#ffffff;font-family:Arial,sans-serif;border-top:6px solid #ff5c00">'
        '<tr><td style="padding:24px 24px 8px"><div style="font-size:12px;letter-spacing:3px;color:#ff5c00">NEW BROCHURE DOWNLOAD</div>'
        f'<div style="font-size:22px;font-weight:bold;color:#08090b;margin-top:6px">{escape(r.full_name)} from {escape(r.company_name)}</div>'
        '<div style="font-size:13px;color:#5b616e;margin-top:4px">downloaded your company brochure. Details below:</div></td></tr>'
        f'<tr><td style="padding:8px 24px"><table role="presentation" width="100%" style="border-collapse:collapse">{cells}</table></td></tr>'
        f'<tr><td style="padding:16px 24px"><a href="tel:{escape(r.phone)}" style="background:#ff5c00;color:#000;padding:10px 18px;text-decoration:none;font-weight:bold;font-size:13px">Call now</a>'
        f'&nbsp;&nbsp;<a href="mailto:{escape(r.email)}" style="background:#08090b;color:#fff;padding:10px 18px;text-decoration:none;font-weight:bold;font-size:13px">Reply by email</a></td></tr>'
        f'<tr><td style="padding:16px 24px 24px;font-size:11px;color:#888">Sent automatically by the {escape(EMAIL_FROM_NAME)} website.</td></tr>'
        '</table></td></tr></table>')


@api_router.post("/brochure-requests")
async def create_brochure_request(payload: BrochureRequestCreate, request: Request):
    ip = (request.headers.get("x-forwarded-for") or (request.client.host if request.client else "")).split(",")[0].strip()
    _rate_limit(ip)
    doc = BrochureRequest(**payload.model_dump())
    token = secrets.token_urlsafe(24)
    data = doc.to_mongo() | {"token": token, "token_expires": (datetime.now(timezone.utc) + timedelta(days=30)).isoformat()}
    result = await db.brochure_requests.insert_one(data)
    rid = str(result.inserted_id)
    try:
        await send_email(to=[OWNER_EMAIL], subject=f"Brochure download: {payload.full_name} ({payload.company_name})",
                         html=_lead_email_html(payload), idempotency_key=f"brochure-{rid}")
        status = "sent"
    except HTTPException as exc:
        logging.getLogger(__name__).warning("Brochure lead email failed: %s", exc.detail)
        status = "failed"
    await db.brochure_requests.update_one({"_id": result.inserted_id}, {"$set": {"email_status": status}})
    return {"id": rid, "download_url": f"/api/brochure/download?token={token}"}


@api_router.get("/brochure/download")
async def download_brochure(token: str):
    doc = await db.brochure_requests.find_one({"token": token}, {"token_expires": 1})
    if not doc or doc["token_expires"] < datetime.now(timezone.utc).isoformat():
        raise HTTPException(403, "Please fill in the form to download the brochure")
    return FileResponse(BROCHURE_FILE, media_type="application/pdf", filename="NIW-Company-Brochure.pdf")


@api_router.get("/brochure/owner/{token}")
async def owner_download_brochure(token: str):
    if not secrets.compare_digest(token, OWNER_BROCHURE_TOKEN):
        raise HTTPException(403, "Invalid link")
    return FileResponse(BROCHURE_FILE, media_type="application/pdf", filename="NIW-Company-Brochure.pdf")


@api_router.get("/brochure-requests", response_model=List[BrochureRequest])
async def list_brochure_requests(x_admin_key: str = Header(default="")):
    if not secrets.compare_digest(x_admin_key, ADMIN_PASSCODE):
        raise HTTPException(status_code=401, detail="Invalid passcode")
    docs = await db.brochure_requests.find({}, {"token": 0, "token_expires": 0}).sort("created_at", -1).to_list(500)
    return [BrochureRequest.from_mongo(d) for d in docs]


app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
