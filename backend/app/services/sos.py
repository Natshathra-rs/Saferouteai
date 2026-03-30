"""SOS service for emergency alerts."""

import os

# Twilio integration (optional - uses mock if credentials not set)
TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID", "")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN", "")
TWILIO_FROM_NUMBER = os.getenv("TWILIO_FROM_NUMBER", "")


async def send_sos_alert(lat: float, lon: float, phone_number: str, message: str = "") -> dict:
    """Send SOS alert with live location via Twilio SMS."""
    maps_link = f"https://www.google.com/maps?q={lat},{lon}"
    sms_body = (
        f"🚨 SOS ALERT from SafeRoute AI!\n"
        f"Emergency help needed!\n"
        f"📍 Location: {maps_link}\n"
        f"Coordinates: {lat}, {lon}\n"
    )
    if message:
        sms_body += f"Message: {message}\n"
    sms_body += "\nPlease respond immediately!"

    # Try Twilio if configured
    if TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN and TWILIO_FROM_NUMBER:
        try:
            import httpx

            url = f"https://api.twilio.com/2010-04-01/Accounts/{TWILIO_ACCOUNT_SID}/Messages.json"
            data = {
                "To": phone_number,
                "From": TWILIO_FROM_NUMBER,
                "Body": sms_body,
            }
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    url,
                    data=data,
                    auth=(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN),
                )
                if response.status_code == 201:
                    return {
                        "success": True,
                        "message": f"SOS alert sent to {phone_number} via SMS!",
                    }
                else:
                    return {
                        "success": False,
                        "message": f"Twilio error: {response.text}",
                    }
        except Exception as e:
            return {
                "success": False,
                "message": f"SMS sending failed: {str(e)}",
            }

    # Mock response when Twilio is not configured
    return {
        "success": True,
        "message": (
            f"[DEMO MODE] SOS alert prepared for {phone_number}. "
            f"Location: {maps_link}. "
            "Configure Twilio credentials for real SMS delivery."
        ),
    }
