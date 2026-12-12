"""
main.py — FastAPI Application Entry Point for CarSense AI.

This server acts as the central software intelligence layer:
1. Ingests simulated vehicle telemetry from our VehicleSimulationEngine
2. Exposes REST API endpoints for our Next.js mobile app
3. Powers AI diagnostics and conversational car assistant using Google Gemini!
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, Optional

# Import our custom Vehicle Simulation Engine
from simulator.engine import simulation_engine, TelemetryReading

# Import our Gemini AI service
from services.ai_service import explain_diagnostic_code, chat_with_car_assistant

# Initialize the FastAPI application
app = FastAPI(
    title="CarSense AI Backend API",
    description="Intelligent Connected-Car Telemetry & Diagnostic Health Engine with Gemini AI",
    version="1.0.0",
)

# Configure Cross-Origin Resource Sharing (CORS)
# Allows our Next.js frontend (running on http://localhost:3000)
# to make API requests to this Python backend (running on http://localhost:8000).
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],            # In production, restrict to your frontend domain
    allow_credentials=True,
    allow_methods=["*"],            # Allow GET, POST, PUT, DELETE, OPTIONS
    allow_headers=["*"],            # Allow all headers
)

# ---------------------------------------------------------------------------
# Pydantic Request Models for Payload Validation
# ---------------------------------------------------------------------------

class ScenarioRequest(BaseModel):
    """
    Request body for switching the simulation scenario.
    Valid choices: 'normal', 'misfire', 'overheat'
    """
    scenario: str


class ChatRequest(BaseModel):
    """
    Request body for asking the conversational AI car assistant.
    """
    message: str
    vin: Optional[str] = "CSAI-SIM-2024-9981"


# ---------------------------------------------------------------------------
# API Endpoints
# ---------------------------------------------------------------------------

@app.get("/api/health")
def health_check() -> Dict[str, str]:
    """
    Simple health check endpoint to verify backend server is alive and responding.
    """
    return {
        "status": "healthy",
        "service": "CarSense AI Backend",
        "ai_enabled": "true",
        "version": "1.0.0"
    }


@app.get("/api/telemetry", response_model=TelemetryReading)
def get_live_telemetry() -> TelemetryReading:
    """
    Returns the latest real-time vehicle telemetry reading.
    Called periodically by the mobile dashboard to update gauges & status.
    """
    return simulation_engine.get_current_reading()


@app.post("/api/simulator/scenario")
def change_simulation_scenario(request: ScenarioRequest) -> Dict[str, Any]:
    """
    Changes the active simulation scenario in real-time.
    Options: 'normal' | 'misfire' | 'overheat'
    """
    result = simulation_engine.set_scenario(request.scenario)
    if result.get("status") == "error":
        raise HTTPException(status_code=400, detail=result.get("message"))
    return result


@app.get("/api/diagnostics/{code}")
def get_diagnostic_code_info(code: str) -> Dict[str, Any]:
    """
    Returns AI-powered explanation for an OBD-II diagnostic trouble code
    using Google Gemini with the car's current telemetry context.
    """
    code_upper = code.strip().upper()
    current_telemetry = simulation_engine.get_current_reading().model_dump()
    return explain_diagnostic_code(code_upper, current_telemetry)


@app.post("/api/assistant/chat")
def chat_with_assistant(request: ChatRequest) -> Dict[str, Any]:
    """
    Conversational endpoint: Passes user inquiry to Google Gemini 
    along with real-time car metrics (speed, coolant temp, fuel, active DTC).
    """
    if not request.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty.")

    current_telemetry = simulation_engine.get_current_reading().model_dump()
    ai_response = chat_with_car_assistant(request.message, current_telemetry)

    return {
        "user_message": request.message,
        "ai_response": ai_response,
        "vin": request.vin,
        "context_dtc": current_telemetry.get("active_dtc")
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
