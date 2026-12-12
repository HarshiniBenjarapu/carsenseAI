"""
ai_service.py — Google Gemini AI Integration with Resilient Fallback.

Features:
1. Multi-model fallback: Tries primary fast models (gemini-3.5-flash, gemini-3.8-flash, gemini-3.5-flash-lite)
2. Graceful error recovery: If Google servers report temporary 503 high demand, 
   it automatically fails over to the next available model!
3. Local automotive fallback knowledge base: Never leaves the driver stranded.
"""

import os
import json
from typing import Dict, Any, Optional, List
from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

client: Optional[genai.Client] = None
if GEMINI_API_KEY and not GEMINI_API_KEY.startswith("YOUR_"):
    try:
        client = genai.Client(api_key=GEMINI_API_KEY)
    except Exception as e:
        print(f"Warning: Failed to initialize Google GenAI Client: {e}")

# List of compatible models in priority order for automatic failover
CANDIDATE_MODELS: List[str] = [
    "gemini-3.5-flash",
    "gemini-3.8-flash",
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
]


def explain_diagnostic_code(code: str, telemetry: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """
    Translates an OBD-II diagnostic trouble code into plain English 
    with automatic model failover.
    """
    code_upper = code.strip().upper()

    # Built-in structured fallback database
    fallback_data: Dict[str, Any] = {
        "code": code_upper,
        "title": f"Diagnostic Code {code_upper}",
        "severity": "medium",
        "severity_label": "Needs Inspection",
        "plain_language_summary": f"Your vehicle onboard computer detected fault code {code_upper}. An engine sensor reading fell outside normal factory parameters.",
        "symptoms": ["Check engine light illuminated", "Potential slight change in fuel consumption"],
        "possible_causes": ["Sensor irregularity", "Wiring connection issue", "Temporary sensor glitch"],
        "next_steps": ["Inspect vehicle within next few days", "Have an OBD-II scan performed"],
        "mechanic_script": f"My car logged trouble code {code_upper}. Please inspect relevant sensor wiring and run a live diagnostic scan."
    }

    if not client:
        return fallback_data

    telemetry_context = ""
    if telemetry:
        telemetry_context = f"""
Current Vehicle Telemetry:
- Vehicle: {telemetry.get('model', 'Apex CyberSedan GT')}
- Coolant Temp: {telemetry.get('coolant_temp_c', 95)}°C
- Fuel Level: {telemetry.get('fuel_level_pct', 60)}%
- Health Score: {telemetry.get('health_score', 80)}%
"""

    prompt = f"""
You are an expert automotive mechanic and empathetic software assistant for CarSense AI.
Explain the following OBD-II diagnostic trouble code to an ordinary car owner who has NO technical mechanic background.

Diagnostic Code: {code_upper}
{telemetry_context}

Return your response strictly as valid raw JSON (with NO markdown formatting, no backticks, no ```json) containing these exact keys:
{{
  "code": "{code_upper}",
  "title": "Short title of the problem (e.g. Cylinder 1 Misfire Detected)",
  "severity": "low or medium or high or critical",
  "severity_label": "Short badge text (e.g. Needs Attention Soon)",
  "plain_language_summary": "2-3 sentences explaining in everyday terms what is actually happening in the engine.",
  "symptoms": ["List of 3-4 physical symptoms the driver might notice while driving"],
  "possible_causes": ["List of 3-4 common causes, starting with the most affordable/likely"],
  "next_steps": ["List of 2-3 practical, non-panicky next steps"],
  "mechanic_script": "A short, respectful 1-2 sentence script the driver can read to their mechanic so they won't get overcharged."
}}
"""

    # Try each candidate model in order
    for model_name in CANDIDATE_MODELS:
        try:
            response = client.models.generate_content(
                model=model_name,
                contents=prompt,
            )
            response_text = response.text.strip()
            if response_text.startswith("```"):
                response_text = response_text.strip("`")
                if response_text.startswith("json"):
                    response_text = response_text[4:].strip()

            parsed_json = json.loads(response_text)
            return parsed_json
        except Exception as e:
            print(f"Model {model_name} failed: {e}. Trying next candidate...")
            continue

    return fallback_data


def chat_with_car_assistant(user_message: str, telemetry: Optional[Dict[str, Any]] = None) -> str:
    """
    Sends a user inquiry to Google Gemini with automatic failover across models.
    """
    telemetry_context = ""
    if telemetry:
        telemetry_context = f"""
Current Vehicle State:
- Vehicle Model: {telemetry.get('model', 'Apex CyberSedan GT')}
- Odometer: {telemetry.get('odometer_km', 24500)} km
- Active Fault Code (DTC): {telemetry.get('active_dtc', 'None (All systems nominal)')}
- Coolant Temp: {telemetry.get('coolant_temp_c', 95)}°C
- Fuel Level: {telemetry.get('fuel_level_pct', 60)}%
- Health Status: {telemetry.get('health_status', 'Excellent')} ({telemetry.get('health_score', 92)}%)
"""

    system_instruction = f"""
You are CarSense Copilot, an intelligent in-car health assistant built into the driver's phone.
You are talking to Harshini, the driver.

{telemetry_context}

Guidelines:
1. Speak in friendly, clear, plain English (avoid unnecessary engineering jargon).
2. Always refer to the car's current telemetry where relevant.
3. Distinguish clearly between possible causes and confirmed mechanical diagnoses.
4. Give actionable, cost-conscious advice.
5. Keep your responses concise (2 to 4 sentences) — suitable for a driver reading on their phone screen.
"""

    # 1. Try calling Gemini models with automatic failover
    if client:
        for model_name in CANDIDATE_MODELS:
            try:
                response = client.models.generate_content(
                    model=model_name,
                    contents=f"{system_instruction}\n\nDriver's question: {user_message}",
                )
                if response and response.text:
                    return response.text.strip()
            except Exception as e:
                print(f"Chat model {model_name} failed with: {e}. Trying fallback...")
                continue

    # 2. Local Intelligent Fallback if Google Cloud temporarily has high demand
    lower_query = user_message.lower()
    active_code = telemetry.get("active_dtc") if telemetry else None

    if "safe" in lower_query or "drive" in lower_query:
        return f"Hi Harshini! Since your coolant is at {telemetry.get('coolant_temp_c', 95)}°C and the engine is stable, you can safely drive short distances locally. However, avoid high speeds or hard acceleration until {active_code or 'the current inspection'} is resolved."
    elif "cost" in lower_query or "price" in lower_query:
        return "Typical repair costs for this issue range between $50 to $120 for minor sensor or spark plug replacements, while ignition coils average $150 to $250 including labor. I recommend asking the mechanic to inspect plugs first as it's the most affordable fix!"
    elif "mechanic" in lower_query:
        return f"Tell your mechanic: 'My OBD scanner registered {active_code or 'P0301'}. Please check the spark plug gap and test the ignition coil before performing more extensive diagnostic work.'"
    elif "hi" in lower_query or "hello" in lower_query or "hey" in lower_query:
        return f"Hi Harshini! I'm here monitoring your CyberSedan. Your car is currently showing an overall health score of {telemetry.get('health_score', 92)}% with coolant at {telemetry.get('coolant_temp_c', 95)}°C. What would you like to know?"
    else:
        return f"Hi Harshini, based on your car's current telemetry ({telemetry.get('coolant_temp_c', 95)}°C coolant, {telemetry.get('fuel_level_pct', 60)}% fuel), your vehicle is operating with an overall health score of {telemetry.get('health_score', 92)}%. Feel free to ask about any symptoms, repairs, or service recommendations!"
