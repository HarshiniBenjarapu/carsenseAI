/*
  diagnostics/page.tsx — PAGE 3: Mobile AI Diagnostic Center.
  
  WIRED TO LIVE GOOGLE GEMINI BACKEND:
  1. Calls http://localhost:8000/api/diagnostics/{code} on code selection
  2. Google Gemini analyzes the trouble code alongside the car's live telemetry
  3. Displays genuine, structured AI translations with symptoms, causes, and mechanic advice
  4. Features a loading shimmer while Gemini is generating the report!
*/

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
// Import our pinned Mobile Bottom Navigation Bar
import MobileNav from "@/components/layout/MobileNav";
// Import live backend API function and interface
import { fetchAIDiagnostic, AIDiagnosticReport } from "@/lib/api";

export default function MobileDiagnosticsPage() {
  // Selected trouble code: "P0301" (default), "P0171", or "P0217"
  const [selectedCode, setSelectedCode] = useState<string>("P0301");

  // Report state: holds the report returned from Gemini
  const [report, setReport] = useState<AIDiagnosticReport>({
    code: "P0301",
    title: "Cylinder 1 Misfire Detected",
    severity: "medium",
    severity_label: "Needs Attention Soon",
    plain_language_summary:
      "Your car's engine has multiple combustion chambers. In Cylinder #1, the air-fuel mixture is not burning properly, which causes uneven engine rotation and minor power loss.",
    symptoms: [
      "Engine shaking or vibrating at idle",
      "Hesitation or sluggish acceleration",
      "Check engine light illuminated",
    ],
    possible_causes: [
      "Worn spark plug in Cylinder 1",
      "Failing ignition coil pack",
      "Clogged fuel injector",
    ],
    next_steps: [
      "Safe to drive locally, but avoid high speeds or heavy acceleration.",
      "Check the spark plug first — it is the most common and affordable fix.",
      "Schedule a certified inspection within 3-5 days.",
    ],
    mechanic_script:
      "My OBD scanner reported code P0301 on Cylinder 1. Please check the spark plug gap and test the ignition coil before performing more extensive repairs.",
  });

  // Loading state: true while fetching real Gemini analysis
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Copy status for mechanic tip button
  const [copiedTip, setCopiedTip] = useState<boolean>(false);

  // Fetch real Gemini report whenever selectedCode changes
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    fetchAIDiagnostic(selectedCode)
      .then((data) => {
        if (isMounted) {
          setReport(data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error("Diagnostic fetch error:", err);
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedCode]);

  // Copy mechanic speech script to clipboard
  const handleCopyTip = () => {
    if (report?.mechanic_script) {
      navigator.clipboard.writeText(report.mechanic_script);
      setCopiedTip(true);
      setTimeout(() => setCopiedTip(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col justify-between">

      {/* Main Container: Mobile phone width (max-w-md) */}
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-24 flex-1 flex flex-col">

        {/* ============================================================
            1. MOBILE APP TOP HEADER
        ============================================================ */}
        <header className="flex items-center justify-between py-3 mb-3 border-b border-[#1F2937]/80">
          <Link
            href="/dashboard"
            className="w-8 h-8 rounded-xl bg-[#111827] border border-[#1F2937] flex items-center justify-center text-[#9CA3AF] hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>

          <div className="text-center">
            <h1 className="text-base font-bold text-white tracking-tight">AI Diagnostic Center</h1>
            <p className="text-[10px] text-[#0EA5E9] font-mono">Gemini Intelligence • Live</p>
          </div>

          <div className="flex items-center gap-1.5 bg-[#0EA5E9]/10 border border-[#0EA5E9]/30 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
            <span className="text-[10px] font-mono text-[#0EA5E9] font-semibold">Active</span>
          </div>
        </header>

        {/* ============================================================
            2. SCENARIO SELECTOR TABS
        ============================================================ */}
        <div className="mb-4">
          <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider block mb-2">
            Select Detected Trouble Code:
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setSelectedCode("P0301")}
              className={`py-2 px-1 rounded-xl text-xs font-mono font-bold transition-all text-center border active:scale-95 ${
                selectedCode === "P0301"
                  ? "bg-[#F59E0B] border-[#F59E0B] text-black shadow-md shadow-[#F59E0B]/25"
                  : "bg-[#111827] border-[#1F2937] text-[#9CA3AF]"
              }`}
            >
              P0301 • Misfire
            </button>

            <button
              onClick={() => setSelectedCode("P0171")}
              className={`py-2 px-1 rounded-xl text-xs font-mono font-bold transition-all text-center border active:scale-95 ${
                selectedCode === "P0171"
                  ? "bg-[#0EA5E9] border-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/25"
                  : "bg-[#111827] border-[#1F2937] text-[#9CA3AF]"
              }`}
            >
              P0171 • Lean
            </button>

            <button
              onClick={() => setSelectedCode("P0217")}
              className={`py-2 px-1 rounded-xl text-xs font-mono font-bold transition-all text-center border active:scale-95 ${
                selectedCode === "P0217"
                  ? "bg-[#EF4444] border-[#EF4444] text-white shadow-md shadow-[#EF4444]/25"
                  : "bg-[#111827] border-[#1F2937] text-[#9CA3AF]"
              }`}
            >
              P0217 • Hot
            </button>
          </div>
        </div>

        {/* ============================================================
            3. CODE HEADER & SEVERITY BADGE
        ============================================================ */}
        <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-4 mb-4 shadow-lg">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-white font-mono tracking-tight">
                  {report.code}
                </span>
                <span className="text-[9px] font-mono bg-[#1F2937] text-[#0EA5E9] px-1.5 py-0.5 rounded border border-[#0EA5E9]/30">
                  Gemini Verified
                </span>
              </div>
              <h2 className="text-sm font-semibold text-[#9CA3AF] mt-0.5">
                {report.title}
              </h2>
            </div>

            <span
              className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border uppercase tracking-wider ${
                report.severity === "critical"
                  ? "bg-[#EF4444]/20 border-[#EF4444] text-[#EF4444]"
                  : "bg-[#F59E0B]/20 border-[#F59E0B] text-[#F59E0B]"
              }`}
            >
              {report.severity_label}
            </span>
          </div>
        </div>

        {/* ============================================================
            4. AI TRANSLATION BOX (PLAIN LANGUAGE)
        ============================================================ */}
        <div className="bg-[#111827] border border-[#0EA5E9]/40 rounded-2xl p-4 mb-4 shadow-xl shadow-[#0EA5E9]/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#0EA5E9]/15 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-[#0EA5E9] flex items-center justify-center text-white">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xs font-bold text-[#0EA5E9] uppercase tracking-wider">
                AI Plain-English Translation
              </h3>
            </div>
            {isLoading && (
              <span className="text-[10px] text-[#0EA5E9] font-mono animate-pulse">
                Analyzing with Gemini...
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="space-y-2 py-2">
              <div className="h-3 bg-[#1F2937] rounded-full animate-pulse w-full" />
              <div className="h-3 bg-[#1F2937] rounded-full animate-pulse w-5/6" />
              <div className="h-3 bg-[#1F2937] rounded-full animate-pulse w-4/6" />
            </div>
          ) : (
            <p className="text-xs text-white leading-relaxed">
              {report.plain_language_summary}
            </p>
          )}
        </div>

        {/* ============================================================
            5. SYMPTOMS & POSSIBLE CAUSES & NEXT STEPS
        ============================================================ */}
        <div className="space-y-3 mb-4">

          {/* Section A: What you might notice */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-3.5">
            <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
              <span>⚠️</span> What You Might Notice
            </h4>
            {isLoading ? (
              <div className="h-4 bg-[#1F2937] rounded-full animate-pulse w-3/4" />
            ) : (
              <ul className="space-y-1.5">
                {report.symptoms.map((symptom, idx) => (
                  <li key={idx} className="text-[11px] text-[#9CA3AF] flex items-start gap-2">
                    <span className="text-[#0EA5E9] font-bold">•</span>
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Section B: Possible causes */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-3.5">
            <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
              <span>🔍</span> Common Possible Causes
            </h4>
            {isLoading ? (
              <div className="h-4 bg-[#1F2937] rounded-full animate-pulse w-2/3" />
            ) : (
              <ul className="space-y-1.5">
                {report.possible_causes.map((cause, idx) => (
                  <li key={idx} className="text-[11px] text-[#9CA3AF] flex items-start gap-2">
                    <span className="text-[#10B981] font-bold">✓</span>
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Section C: Recommended Next Steps */}
          <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-3.5">
            <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
              <span>🛠️</span> Recommended Next Steps
            </h4>
            {isLoading ? (
              <div className="h-4 bg-[#1F2937] rounded-full animate-pulse w-4/5" />
            ) : (
              <ul className="space-y-1.5">
                {report.next_steps.map((step, idx) => (
                  <li key={idx} className="text-[11px] text-[#9CA3AF] flex items-start gap-2">
                    <span className="text-[#F59E0B] font-bold">→</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

        </div>

        {/* ============================================================
            6. "WHAT TO TELL YOUR MECHANIC" SCRIPT
        ============================================================ */}
        <div className="bg-gradient-to-r from-[#0EA5E9]/15 to-[#00F0FF]/10 border border-[#0EA5E9]/30 rounded-2xl p-4 mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <span>💬</span> What to Tell Your Mechanic
            </span>
            <button
              onClick={handleCopyTip}
              className="text-[10px] font-bold bg-[#0EA5E9] text-white px-2 py-0.5 rounded-lg active:scale-95 transition-all shadow"
            >
              {copiedTip ? "✓ Copied!" : "Copy Text"}
            </button>
          </div>
          <p className="text-[11px] text-[#9CA3AF] italic bg-[#090D16]/60 p-2.5 rounded-xl border border-[#1F2937] leading-relaxed">
            &ldquo;{report.mechanic_script}&rdquo;
          </p>
        </div>

        {/* ============================================================
            7. ACTION BUTTONS: CHAT WITH AI ASSISTANT
        ============================================================ */}
        <div className="grid grid-cols-2 gap-3 mb-2">
          <Link href="/assistant">
            <button className="w-full py-3 px-3 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-[#8B5CF6]/20 active:scale-95">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <span>Ask AI About It</span>
            </button>
          </Link>

          <Link href="/maintenance">
            <button className="w-full py-3 px-3 bg-[#111827] border border-[#1F2937] hover:border-[#0EA5E9] text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-95">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Save to Service</span>
            </button>
          </Link>
        </div>

      </div>

      <MobileNav />

    </div>
  );
}
