"""
engine.py — The Simulated Vehicle Data Engine for CarSense AI.

In real life, a physical car with an OBD-II diagnostic adapter 
streams raw CAN bus signals to an onboard computer.

Because this is a software-first prototype, this engine acts as our 
"Virtual Car". It calculates realistic vehicle physics, sensor noise, 
and triggers diagnostic trouble codes (DTCs) based on chosen scenarios.
"""

import time
import random
from typing import Optional, Dict, Any
from pydantic import BaseModel

class TelemetryReading(BaseModel):
    """
    Pydantic data model representing a single live snapshot 
    of the vehicle's sensor data.
    """
    vin: str                     # Vehicle Identification Number
    model: str                   # Vehicle make & model
    odometer_km: float           # Total distance driven in kilometers
    speed_kmh: float             # Vehicle speed in km/h
    rpm: int                     # Engine RPM (Revolutions Per Minute)
    coolant_temp_c: float        # Engine coolant temperature in Celsius
    fuel_level_pct: float        # Fuel tank percentage (0 - 100%)
    health_score: int            # Vehicle overall health (0 - 100%)
    health_status: str           # Status label: "Excellent", "Needs Attention", "Critical"
    active_dtc: Optional[str]    # Diagnostic Trouble Code (e.g. "P0301") or None
    dtc_description: str         # Simple description of active condition
    scenario: str                # Current simulation mode: "normal", "misfire", "overheat"
    timestamp: float             # Epoch timestamp when reading was recorded


class VehicleSimulationEngine:
    """
    Stateful engine that simulates a moving connected car.
    Supports 3 realistic driving scenarios:
    1. 'normal': Nominal highway cruising (healthy car)
    2. 'misfire': Cylinder 1 misfire (P0301)
    3. 'overheat': Cooling system failure / radiator leak (P0217)
    """

    def __init__(self):
        # Car Identification info
        self.vin: str = "CSAI-SIM-2024-9981"
        self.model: str = "2024 Apex CyberSedan GT"
        self.odometer_km: float = 24500.0

        # Current active scenario
        self.current_scenario: str = "normal"

        # Baseline vehicle telemetry state
        self.fuel_level: float = 60.0
        self.last_update_time: float = time.time()

    def set_scenario(self, scenario_name: str) -> Dict[str, Any]:
        """
        Switch the active simulation scenario.
        Allowed values: 'normal', 'misfire', 'overheat'
        """
        scenario_clean = scenario_name.strip().lower()
        if scenario_clean in ["normal", "misfire", "overheat"]:
            self.current_scenario = scenario_clean
            return {"status": "success", "active_scenario": self.current_scenario}
        else:
            return {
                "status": "error",
                "message": f"Unknown scenario '{scenario_name}'. Use 'normal', 'misfire', or 'overheat'."
            }

    def get_current_reading(self) -> TelemetryReading:
        """
        Calculates and returns the latest live sensor readings, 
        adding realistic subtle fluctuations (like slight speed & RPM changes).
        """
        now = time.time()
        elapsed_seconds = now - self.last_update_time
        self.last_update_time = now

        # Add a tiny fraction of distance driven based on simulated speed
        # Distance = Speed (km/h) * Time (hours)
        simulated_speed = 45.0  # Default nominal speed

        if self.current_scenario == "normal":
            # Scenario 1: Nominal healthy highway cruise
            # Speed fluctuates naturally between 43 and 48 km/h
            speed = round(45.0 + random.uniform(-2.0, 3.0), 1)
            # RPM tracks speed: around 2,000 - 2,200 RPM
            rpm = int(2100 + random.randint(-50, 75))
            # Normal coolant temp is between 90°C and 96°C
            coolant_temp = round(94.5 + random.uniform(-0.5, 1.2), 1)
            health_score = 92
            health_status = "Excellent"
            active_dtc = None
            dtc_description = "All onboard vehicle systems operating within nominal manufacturer thresholds."

        elif self.current_scenario == "misfire":
            # Scenario 2: Cylinder 1 Misfire (DTC P0301)
            # Uneven cylinder power makes engine stumble & RPM oscillate
            speed = round(38.0 + random.uniform(-3.0, 2.0), 1)
            # RPM fluctuates erratically due to unburned combustion cycles
            rpm = int(1650 + random.randint(-120, 140))
            # Temperature slightly elevated due to uneven exhaust burning
            coolant_temp = round(97.8 + random.uniform(-0.8, 1.5), 1)
            health_score = 68
            health_status = "Needs Attention"
            active_dtc = "P0301"
            dtc_description = "Cylinder 1 Misfire Detected: Incomplete combustion in cylinder 1 causing engine hesitation."

        elif self.current_scenario == "overheat":
            # Scenario 3: Engine Overheating (DTC P0217)
            # Car goes into 'Limp Mode' to protect engine components
            speed = round(20.0 + random.uniform(-1.0, 1.5), 1)
            rpm = int(1200 + random.randint(-30, 30))
            # Coolant temperature dangerously spikes above 115°C
            coolant_temp = round(118.4 + random.uniform(0.0, 1.8), 1)
            health_score = 42
            health_status = "Critical Overheat"
            active_dtc = "P0217"
            dtc_description = "Engine Coolant Over-Temperature: Coolant fluid exceeded 115°C safety threshold."

        else:
            # Fallback
            speed = 45.0
            rpm = 2000
            coolant_temp = 95.0
            health_score = 90
            health_status = "Normal"
            active_dtc = None
            dtc_description = "Normal driving"

        # Increment odometer based on speed (capped to small incremental values per request)
        distance_driven = (speed / 3600.0) * min(elapsed_seconds, 1.0)
        self.odometer_km = round(self.odometer_km + distance_driven, 2)

        # Construct and return validated Pydantic model
        return TelemetryReading(
            vin=self.vin,
            model=self.model,
            odometer_km=self.odometer_km,
            speed_kmh=speed,
            rpm=rpm,
            coolant_temp_c=coolant_temp,
            fuel_level_pct=self.fuel_level,
            health_score=health_score,
            health_status=health_status,
            active_dtc=active_dtc,
            dtc_description=dtc_description,
            scenario=self.current_scenario,
            timestamp=now,
        )


# Global singleton instance of the simulation engine
simulation_engine = VehicleSimulationEngine()
