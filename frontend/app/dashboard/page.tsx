/*
  dashboard/page.tsx — PAGE 2: Mobile-First Vehicle Health & Telemetry App.
  
  WIRED TO LIVE FASTAPI BACKEND:
  1. Polls live vehicle telemetry from http://localhost:8000/api/telemetry every 2.5s
  2. Sends real scenario switch requests to the Python simulation engine
  3. Displays live physical sensor readings: Speed, RPM, Coolant Temp, Fuel, Health
  4. Reacts immediately when a fault code like P0301 is detected on the backend!
*/

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
// Import our pinned Mobile Bottom Navigation Bar
import MobileNav from "@/components/layout/MobileNav";
// Import live backend API functions
import { fetchLiveTelemetry, switchScenario, LiveTelemetry } from "@/lib/api";

export default function MobileDashboardPage() {
  // Scenario state: controls current simulated car condition
  const [scenario, setScenario] = useState<"normal" | "misfire" | "overheat">("normal");

  // Live telemetry state received from Python backend
  const [telemetry, setTelemetry] = useState<LiveTelemetry>({
    vin: "CSAI-SIM-2024-9981",
    model: "2024 Apex CyberSedan GT",
    odometer_km: 24500,
    speed_kmh: 45,
    rpm: 2100,
    coolant_temp_c: 95,
    fuel_level_pct: 60,
    health_score: 92,
    health_status: "Excellent",
    active_dtc: null,
    dtc_description: "All onboard vehicle systems operating within nominal manufacturer thresholds.",
    scenario: "normal",
    timestamp: 0, // Initial static timestamp to satisfy Next.js prerender rules
  });

  // Track if backend is connected
  const [isConnected, setIsConnected] = useState<boolean>(true);

  // Poll live telemetry from FastAPI backend every 2.5 seconds
  useEffect(() => {
    const updateTelemetry = async () => {
      try {
        const data = await fetchLiveTelemetry();
        setTelemetry(data);
        setIsConnected(true);
      } catch (err) {
        console.error("Backend telemetry poll error:", err);
        setIsConnected(false);
      }
    };

    // Initial fetch
    updateTelemetry();

    // Periodic polling timer
    const intervalId = setInterval(updateTelemetry, 2500);

    return () => clearInterval(intervalId);
  }, []);

  /*
    handleScenarioChange:
    Calls Python FastAPI POST /api/simulator/scenario to trigger realistic car physics!
  */
  const handleScenarioChange = async (newScenario: "normal" | "misfire" | "overheat") => {
    setScenario(newScenario);
    try {
      await switchScenario(newScenario);
      // Immediately refresh telemetry snapshot
      const updated = await fetchLiveTelemetry();
      setTelemetry(updated);
    } catch (err) {
      console.error("Error switching scenario:", err);
    }
  };

  return (
    // Outer App Shell: Dark cockpit background, constrained to phone width (max-w-md)
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col justify-between">

      {/* Mobile App Container */}
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-24 flex-1 flex flex-col">

        {/* ============================================================
            1. MOBILE APP TOP HEADER
            Connected car model name, live connection pulse & avatar
        ============================================================ */}
        <header className="flex items-center justify-between py-3 mb-3">
          {/* Left: Connected car model name & live link indicator */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0EA5E9] flex items-center justify-center font-bold text-white text-sm shadow-md shadow-[#0EA5E9]/30">
              C
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-[#10B981] animate-ping" : "bg-[#EF4444]"}`} />
                <span className="text-xs font-mono font-semibold text-white tracking-tight">
                  {telemetry.model.split(" ")[1] || "CyberSedan"}
                </span>
                <span className="text-[9px] text-[#0EA5E9] font-mono bg-[#0EA5E9]/10 px-1 rounded">
                  {isConnected ? "API Live" : "Offline"}
                </span>
              </div>
              <p className="text-[10px] text-[#9CA3AF]">
                VIN: {telemetry.vin.slice(0, 13)} • {telemetry.odometer_km.toLocaleString()} km
              </p>
            </div>
          </div>

          {/* Right: Alert Bell & Avatar */}
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-xl bg-[#111827] border border-[#1F2937] text-[#9CA3AF]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {telemetry.active_dtc && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full animate-ping" />
              )}
            </button>

            {/* Profile Avatar */}
            <div className="w-8 h-8 rounded-xl bg-[#0EA5E9] text-white text-xs font-bold flex items-center justify-center shadow-md shadow-[#0EA5E9]/30">
              H
            </div>
          </div>
        </header>

        {/* ============================================================
            2. WELCOME GREETING
        ============================================================ */}
        <div className="mb-4">
          <h1 className="text-2xl font-black text-white tracking-tight">
            Welcome, <span className="text-[#0EA5E9]">Harshini!</span>
          </h1>
          <p className="text-xs text-[#9CA3AF] mt-0.5">
            {telemetry.active_dtc
              ? "⚠️ Warning alert active. Tap below to see AI explanation."
              : "Your car is operating in optimal condition today."}
          </p>
        </div>

        {/* ============================================================
            3. 3D CONNECTED CAR CARD
        ============================================================ */}
        <div className="relative mb-4 rounded-2xl overflow-hidden border border-[#1F2937] bg-[#111827] p-3 shadow-xl">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#0EA5E9]/20 rounded-full blur-3xl pointer-events-none -z-0" />

          <div className="relative w-full h-44 rounded-xl overflow-hidden">
            <Image
              src="/car-hero.jpg"
              alt="Connected Vehicle 3D Preview"
              fill
              className="object-cover"
              priority
            />

            {/* Live OBD-II Pill */}
            <div className="absolute top-2.5 left-2.5 bg-[#090D16]/80 backdrop-blur-md border border-[#1F2937] px-2.5 py-1 rounded-lg flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
              <span className="text-[10px] font-mono text-white font-medium">FastAPI Engine • Live</span>
            </div>

            {/* Health Status Pill */}
            <div className="absolute bottom-2.5 right-2.5 bg-[#090D16]/90 backdrop-blur-md border border-[#1F2937] px-3 py-1 rounded-xl">
              <span className={`text-xs font-bold font-mono ${
                telemetry.health_score > 80 ? "text-[#10B981]" : telemetry.health_score > 50 ? "text-[#F59E0B]" : "text-[#EF4444]"
              }`}>
                {telemetry.health_score}% • {telemetry.health_status}
              </span>
            </div>
          </div>
        </div>

        {/* ============================================================
            4. ACTIVE DTC FAULT BANNER (Visible only when fault triggered)
        ============================================================ */}
        {telemetry.active_dtc && (
          <Link href="/diagnostics" className="mb-4 block">
            <div className="p-3.5 rounded-2xl bg-[#EF4444]/15 border border-[#EF4444]/50 flex items-center justify-between shadow-lg shadow-[#EF4444]/10 transition-transform active:scale-[0.98]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EF4444]/20 text-[#EF4444] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black text-[#EF4444] tracking-wide font-mono">
                      FAULT CODE: {telemetry.active_dtc}
                    </span>
                  </div>
                  <p className="text-[11px] text-white line-clamp-1 mt-0.5">
                    {telemetry.dtc_description}
                  </p>
                </div>
              </div>
              <span className="text-white text-xs font-bold bg-[#EF4444] px-2.5 py-1 rounded-lg shrink-0">
                AI Fix →
              </span>
            </div>
          </Link>
        )}

        {/* ============================================================
            5. 2x2 TELEMETRY METRIC TILES (LIVE FROM FASTAPI)
        ============================================================ */}
        <section className="grid grid-cols-2 gap-3 mb-4">

          {/* Tile 1: Health Score */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#9CA3AF] uppercase font-bold tracking-wider">Health</span>
              <div className="w-6 h-6 rounded-lg bg-[#10B981]/15 text-[#10B981] flex items-center justify-center">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-black text-white font-mono">
                {telemetry.health_score}%
              </div>
              <p className={`text-[10px] font-semibold mt-0.5 ${
                telemetry.health_score > 80 ? "text-[#10B981]" : telemetry.health_score > 50 ? "text-[#F59E0B]" : "text-[#EF4444]"
              }`}>
                {telemetry.health_status}
              </p>
            </div>
          </div>

          {/* Tile 2: Speed & RPM */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#9CA3AF] uppercase font-bold tracking-wider">Speed</span>
              <div className="w-6 h-6 rounded-lg bg-[#0EA5E9]/15 text-[#0EA5E9] flex items-center justify-center">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-black text-white font-mono">
                {telemetry.speed_kmh} <span className="text-xs text-[#9CA3AF] font-normal">km/h</span>
              </div>
              <p className="text-[10px] font-semibold text-[#0EA5E9] mt-0.5">
                {telemetry.rpm.toLocaleString()} RPM
              </p>
            </div>
          </div>

          {/* Tile 3: Fuel Level */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#9CA3AF] uppercase font-bold tracking-wider">Fuel</span>
              <div className="w-6 h-6 rounded-lg bg-[#F59E0B]/15 text-[#F59E0B] flex items-center justify-center">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-black text-white font-mono">
                {telemetry.fuel_level_pct}%
              </div>
              <p className="text-[10px] font-semibold text-[#F59E0B] mt-0.5">
                ~340 km range
              </p>
            </div>
          </div>

          {/* Tile 4: Engine Coolant Temperature */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#9CA3AF] uppercase font-bold tracking-wider">Engine Temp</span>
              <div className="w-6 h-6 rounded-lg bg-[#8B5CF6]/15 text-[#8B5CF6] flex items-center justify-center">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-black text-white font-mono">
                {telemetry.coolant_temp_c}°C
              </div>
              <p className={`text-[10px] font-semibold mt-0.5 ${
                telemetry.coolant_temp_c > 105 ? "text-[#EF4444]" : "text-[#10B981]"
              }`}>
                {telemetry.coolant_temp_c > 105 ? "Critical Overheat" : "Normal Temp"}
              </p>
            </div>
          </div>

        </section>

        {/* ============================================================
            6. QUICK ACTION APPS
        ============================================================ */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <Link href="/diagnostics">
            <div className="bg-[#111827] border border-[#1F2937] hover:border-[#0EA5E9] p-3 rounded-2xl flex items-center gap-2.5 transition-all active:scale-95">
              <div className="w-9 h-9 rounded-xl bg-[#0EA5E9]/15 text-[#0EA5E9] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-white">Diagnostics</p>
                <p className="text-[10px] text-[#9CA3AF]">Scan OBD-II</p>
              </div>
            </div>
          </Link>

          <Link href="/assistant">
            <div className="bg-[#111827] border border-[#1F2937] hover:border-[#8B5CF6] p-3 rounded-2xl flex items-center gap-2.5 transition-all active:scale-95">
              <div className="w-9 h-9 rounded-xl bg-[#8B5CF6]/15 text-[#8B5CF6] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-white">AI Assistant</p>
                <p className="text-[10px] text-[#9CA3AF]">Ask Advice</p>
              </div>
            </div>
          </Link>
        </div>

        {/* ============================================================
            7. MOBILE TELEMETRY SIMULATOR CONTROLS (SENDS REAL API CALLS)
        ============================================================ */}
        <section className="bg-[#111827] border border-[#0EA5E9]/40 rounded-2xl p-4 shadow-lg shadow-[#0EA5E9]/5">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#0EA5E9] animate-pulse" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Simulate Car Condition (FastAPI)
              </h3>
            </div>
            <span className="text-[10px] font-mono text-[#0EA5E9] bg-[#0EA5E9]/10 px-2 py-0.5 rounded border border-[#0EA5E9]/30 uppercase font-bold">
              {telemetry.scenario}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleScenarioChange("normal")}
              className={`py-2 px-2 rounded-xl text-center border text-[11px] font-bold transition-all active:scale-95 ${
                telemetry.scenario === "normal"
                  ? "bg-[#10B981] border-[#10B981] text-white shadow-md shadow-[#10B981]/30"
                  : "bg-[#090D16] border-[#1F2937] text-[#9CA3AF]"
              }`}
            >
              Normal
            </button>

            <button
              onClick={() => handleScenarioChange("misfire")}
              className={`py-2 px-2 rounded-xl text-center border text-[11px] font-bold transition-all active:scale-95 ${
                telemetry.scenario === "misfire"
                  ? "bg-[#F59E0B] border-[#F59E0B] text-black shadow-md shadow-[#F59E0B]/30"
                  : "bg-[#090D16] border-[#1F2937] text-[#9CA3AF]"
              }`}
            >
              P0301 Fault
            </button>

            <button
              onClick={() => handleScenarioChange("overheat")}
              className={`py-2 px-2 rounded-xl text-center border text-[11px] font-bold transition-all active:scale-95 ${
                telemetry.scenario === "overheat"
                  ? "bg-[#EF4444] border-[#EF4444] text-white shadow-md shadow-[#EF4444]/30"
                  : "bg-[#090D16] border-[#1F2937] text-[#9CA3AF]"
              }`}
            >
              Overheat
            </button>
          </div>
        </section>

      </div>

      <MobileNav />

    </div>
  );
}
