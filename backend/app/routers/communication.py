from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import os

router = APIRouter()

# Data Models
class CommunicationRequest(BaseModel):
    phone_number: str
    message: str = ""

# Configuration (Placeholders for User to Fill)
TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID", "your_sid_here")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN", "your_token_here")
TWILIO_PHONE_NUMBER = os.getenv("TWILIO_PHONE_NUMBER", "+1234567890")

@router.post("/send-sms")
async def send_sms_api(request: CommunicationRequest):
    """
    Simulates sending an SMS via Twilio.
    To make this REAL, sign up at Twilio.com and set your env variables.
    """
    print(f"------------ BACKEND SMS LOG ------------")
    print(f"To: {request.phone_number}")
    print(f"Message: {request.message}")
    print(f"Status: SENT (Simulation Mode)")
    print(f"---------------------------------------")
    
    # Real Code Snippet (Commented Out):
    # client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
    # message = client.messages.create(
    #     body=request.message,
    #     from_=TWILIO_PHONE_NUMBER,
    #     to=request.phone_number
    # )
    
    return {"status": "success", "detail": "SMS Dispatched via Gateway"}

@router.post("/initiate-call")
async def initiate_call_api(request: CommunicationRequest):
    """
    Simulates initiating a Voice Call.
    """
    print(f"------------ BACKEND CALL LOG ------------")
    print(f"Dialing: {request.phone_number}")
    print(f"Gateway: VOIP Secure Bridge")
    print(f"Status: CONNECTING...")
    print(f"----------------------------------------")
    
    return {"status": "success", "detail": "Call Initiated"}

@router.post("/send-whatsapp")
async def send_whatsapp_api(request: CommunicationRequest):
    """
    Simulates sending a WhatsApp Template Message.
    """
    print(f"------------ BACKEND WHATSAPP LOG ------------")
    print(f"To: {request.phone_number}")
    print(f"Template: interview_invite_v1")
    print(f"--------------------------------------------")
    
    return {"status": "success", "detail": "WhatsApp Message Queued"}
