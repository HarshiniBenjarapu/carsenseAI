/*
  api.ts — Centralized API Client for CarSense AI Mobile Frontend.
  
  This module connects our Next.js UI components to our Python FastAPI backend (http://localhost:8000).
  It handles:
  1. Fetching live telemetry readings (Speed, RPM, Coolant Temp, Fuel, Health)
  2. Switching simulation scenarios ('normal', 'misfire', 'overheat')
  3. Asking the Gemini AI Assistant questions with live car context
  4. Fetching AI diagnostic explanations for DTC codes
*/

// The base URL of our running FastAPI backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// TypeScript interface matching the backend TelemetryReading Pydantic model
export interface LiveTelemetry {
  vin: string;
  model: string;
  odometer_km: number;
  speed_kmh: number;
  rpm: number;
  coolant_temp_c: number;
  fuel_level_pct: number;
  health_score: number;
  health_status: string;
  active_dtc: string | null;
  dtc_description: string;
  scenario: string;
  timestamp: number;
}

// TypeScript interface for AI diagnostic report from backend
export interface AIDiagnosticReport {
  code: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  severity_label: string;
  plain_language_summary: string;
  symptoms: string[];
  possible_causes: string[];
  next_steps: string[];
  mechanic_script: string;
}

// TypeScript interface for AI Chat response
export interface AIChatResponse {
  user_message: string;
  ai_response: string;
  vin: string;
  context_dtc: string | null;
}

/**
 * Fetches the latest live vehicle telemetry snapshot from FastAPI.
 */
export async function fetchLiveTelemetry(): Promise<LiveTelemetry> {
  const response = await fetch(`${API_BASE_URL}/telemetry`, {
    cache: "no-store", // Always fetch live data, do not cache
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch telemetry: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Tells the backend simulation engine to switch scenarios.
 * @param scenario 'normal' | 'misfire' | 'overheat'
 */
export async function switchScenario(scenario: "normal" | "misfire" | "overheat"): Promise<{ status: string; active_scenario: string }> {
  const response = await fetch(`${API_BASE_URL}/simulator/scenario`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ scenario }),
  });

  if (!response.ok) {
    throw new Error(`Failed to switch scenario: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Sends a driver question to the real Gemini AI backend.
 */
export async function askAIAssistant(message: string): Promise<AIChatResponse> {
  const response = await fetch(`${API_BASE_URL}/assistant/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error(`AI assistant error: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetches real Gemini AI structured diagnostic explanation for a DTC code.
 */
export async function fetchAIDiagnostic(code: string): Promise<AIDiagnosticReport> {
  const response = await fetch(`${API_BASE_URL}/diagnostics/${code}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch diagnostic explanation: ${response.statusText}`);
  }

  return response.json();
}
