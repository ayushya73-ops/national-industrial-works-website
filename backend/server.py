import asyncio
import os
import logging
import secrets
from contextlib import suppress
from pathlib import Path
from datetime import datetime, timezone
from typing import Annotated, List, Optional

from bson import ObjectId
from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, Header, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import AliasChoices, BaseModel, BeforeValidator, ConfigDict, EmailStr, Field
from pymongo import DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]
ADMIN_PASSCODE = os.environ['ADMIN_PASSCODE']

INDEXES: dict[str, list[IndexModel]] = {
    "inquiries": [IndexModel([("created_at", DESCENDING)], name="created_at_desc")],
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
