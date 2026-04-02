import logging
import os
import smtplib
from email.message import EmailMessage
from pathlib import Path

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException, status
from fastapi.concurrency import run_in_threadpool
from pydantic import BaseModel
from starlette.middleware.cors import CORSMiddleware


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# Define Models
class ContactForm(BaseModel):
    name: str
    email: str
    phone: str
    subject: str
    message: str


def send_contact_email(payload: ContactForm):
    smtp_host = os.environ.get("SMTP_HOST")
    smtp_port = int(os.environ.get("SMTP_PORT", "587"))
    smtp_user = os.environ.get("SMTP_USER")
    smtp_password = os.environ.get("SMTP_PASSWORD")
    smtp_from = os.environ.get("SMTP_FROM", smtp_user)
    contact_to = os.environ.get("CONTACT_TO_EMAIL") or smtp_from

    if not all([smtp_host, smtp_user, smtp_password, smtp_from, contact_to]):
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Email service is not configured on the server.",
        )

    msg = EmailMessage()
    msg["Subject"] = f"[Website Contact] {payload.subject}"
    msg["From"] = smtp_from
    msg["To"] = contact_to
    msg["Reply-To"] = payload.email
    msg.set_content(
        f"""New contact form submission

Name: {payload.name}
Email: {payload.email}
Phone: {payload.phone}
Subject: {payload.subject}

Message:
{payload.message}
"""
    )

    with smtplib.SMTP(smtp_host, smtp_port, timeout=30) as server:
        server.starttls()
        server.login(smtp_user, smtp_password)
        server.send_message(msg)

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Email service is running."}


@api_router.post("/contact")
async def submit_contact_form(payload: ContactForm):
    try:
        await run_in_threadpool(send_contact_email, payload)
        return {"message": "Contact form sent successfully."}
    except HTTPException:
        raise
    except Exception as exc:
        logger.exception("Failed to send contact email: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to send message. Please try again later.",
        )

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
