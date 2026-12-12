/*
  page.tsx (inside /app folder) — This is the HOME PAGE of CarSense AI.
  
  When a user visits your website (e.g., http://localhost:3000), 
  THIS is the first page they see.
  
  What this page contains:
  1. Top Navigation Bar (Logo, Nav Links, "Get Started" button, Mobile menu)
  2. Hero Section (Headline, Glow effect, Subtitle, CTA buttons, Stats)
  3. Features Section (3 cards highlighting Dashboard, AI Diagnostics, Maintenance)
  4. Call To Action (CTA) Banner
  5. Footer (Copyright notice and links)
*/

// "use client" tells Next.js this component runs on the client-side (in the browser).
// We need this because we use interactivity like useState and onClick.
"use client";

// Import React and the useState hook to manage component state
import React, { useState } from "react";

// Import Next.js Link component for fast, client-side page transitions
import Link from "next/link";

// Import Next.js Image component for optimized image rendering
import Image from "next/image";

/*
  LandingPage component:
  This is the primary React functional component for the landing page.
*/
export default function LandingPage() {

  // State to track whether the mobile menu is open (true) or closed (false)
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    // Outer page container with dark theme background (#090D16) and light text (#F3F4F6)
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] overflow-x-hidden">

      {/* ============================================================
          1. NAVIGATION BAR
          Sticks to top of screen and uses a backdrop blur glass effect.
      ============================================================ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#090D16]/90 backdrop-blur-md border-b border-[#1F2937] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo container */}
          <div className="flex items-center gap-3">
            {/* Logo icon box */}
            <div className="w-9 h-9 bg-[#0EA5E9] rounded-lg flex items-center justify-center shadow-lg shadow-[#0EA5E9]/30">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            {/* Logo text title */}
            <span className="text-xl font-bold">
              <span className="text-white">CarSense</span>
              <span className="text-[#0EA5E9]"> AI</span>
            </span>
          </div>

          {/* Desktop links - hidden on mobile screens, shown on md+ */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/dashboard" className="text-[#9CA3AF] hover:text-[#0EA5E9] transition-colors duration-200">
              Dashboard
            </Link>
            <Link href="/diagnostics" className="text-[#9CA3AF] hover:text-[#0EA5E9] transition-colors duration-200">
              Diagnostics
            </Link>
            <Link href="/assistant" className="text-[#9CA3AF] hover:text-[#0EA5E9] transition-colors duration-200">
              AI Assistant
            </Link>
            <Link href="/maintenance" className="text-[#9CA3AF] hover:text-[#0EA5E9] transition-colors duration-200">
              Maintenance
            </Link>
          </div>

          {/* Desktop Call to action button */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/dashboard">
              <button className="bg-[#0EA5E9] hover:bg-[#0284C7] text-white px-5 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-lg shadow-[#0EA5E9]/30">
                Get Started
              </button>
            </Link>
          </div>

          {/* Mobile hamburger menu button */}
          <button
            className="md:hidden text-[#9CA3AF] hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isMenuOpen ? (
              // Close icon (X)
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger icon (3 bars)
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile dropdown menu body */}
        {isMenuOpen && (
          <div className="md:hidden px-6 py-4 border-t border-[#1F2937] flex flex-col gap-4">
            <Link href="/dashboard" className="text-[#9CA3AF] hover:text-[#0EA5E9]" onClick={() => setIsMenuOpen(false)}>
              Dashboard
            </Link>
            <Link href="/diagnostics" className="text-[#9CA3AF] hover:text-[#0EA5E9]" onClick={() => setIsMenuOpen(false)}>
              Diagnostics
            </Link>
            <Link href="/assistant" className="text-[#9CA3AF] hover:text-[#0EA5E9]" onClick={() => setIsMenuOpen(false)}>
              AI Assistant
            </Link>
            <Link href="/maintenance" className="text-[#9CA3AF] hover:text-[#0EA5E9]" onClick={() => setIsMenuOpen(false)}>
              Maintenance
            </Link>
            <Link href="/dashboard" onClick={() => setIsMenuOpen(false)}>
              <button className="w-full bg-[#0EA5E9] text-white py-2.5 rounded-lg font-semibold">
                Get Started
              </button>
            </Link>
          </div>
        )}
      </nav>

      {/* ============================================================
          2. HERO SECTION
          Two-column cockpit layout:
          Left side: Headline, description, action buttons, metrics
          Right side: 3D Connected vehicle showcase with live telemetry pill
      ============================================================ */}
      <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">

        {/* Ambient background glow circle */}
        <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-[#0EA5E9]/15 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* 2-Column Responsive Grid: Stacks on mobile, side-by-side on lg screens */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT COLUMN: Text, Value Proposition, Action Buttons & Metrics (7 cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-[#0EA5E9]/10 border border-[#0EA5E9]/30 rounded-full px-4 py-2 mb-6">
              {/* Animated green pulse indicator dot */}
              <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
              <span className="text-sm text-[#0EA5E9] font-medium">
                AI-Powered Vehicle Intelligence
              </span>
            </div>

            {/* Main Hero Headline */}
            <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight mb-6">
              <span className="text-white">Understand Your</span>
              <br />
              {/* Gradient text accent */}
              <span className="bg-gradient-to-r from-[#0EA5E9] to-[#00F0FF] bg-clip-text text-transparent">
                Car, Instantly
              </span>
            </h1>

            {/* Subtitle description */}
            <p className="text-lg text-[#9CA3AF] max-w-xl mb-8 leading-relaxed">
              CarSense AI translates confusing car diagnostic codes and 
              warning lights into simple, plain-language explanations — 
              so you always know what is happening with your vehicle.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 w-full sm:w-auto">
              {/* Launch Dashboard Button */}
              <Link href="/dashboard">
                <button className="w-full sm:w-auto bg-[#0EA5E9] hover:bg-[#0284C7] text-white px-8 py-3.5 rounded-xl text-base font-bold transition-all duration-200 shadow-xl shadow-[#0EA5E9]/40 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Launch Dashboard
                </button>
              </Link>

              {/* See How It Works Button (Scrolls to #features) */}
              <a href="#features">
                <button className="w-full sm:w-auto border border-[#1F2937] hover:border-[#0EA5E9] text-[#9CA3AF] hover:text-white px-8 py-3.5 rounded-xl text-base font-semibold transition-all duration-200 bg-transparent text-center">
                  See How It Works
                </button>
              </a>
            </div>

            {/* Highlight Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#1F2937]/80 w-full max-w-lg">
              {/* Metric 1 */}
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#0EA5E9]">50+</div>
                <div className="text-xs sm:text-sm text-[#9CA3AF] mt-1">Diagnostic Codes</div>
              </div>

              {/* Metric 2 */}
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#0EA5E9]">AI</div>
                <div className="text-xs sm:text-sm text-[#9CA3AF] mt-1">Plain Language</div>
              </div>

              {/* Metric 3 */}
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#0EA5E9]">Live</div>
                <div className="text-xs sm:text-sm text-[#9CA3AF] mt-1">Telemetry</div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: 3D Car Render with live cockpit frame (5 cols on desktop) */}
          <div className="lg:col-span-5 relative w-full group">
            {/* Ambient cyan glow behind car */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0EA5E9]/25 via-[#00F0FF]/15 to-transparent blur-3xl rounded-3xl -z-10" />

            {/* Container card with sleek border and dark cockpit elevation */}
            <div className="relative overflow-hidden rounded-2xl border border-[#1F2937] bg-[#111827]/70 backdrop-blur-md p-2 shadow-2xl shadow-[#0EA5E9]/15">
              <Image
                src="/car-hero.jpg" // 3D render located in public folder
                alt="CarSense AI 3D Connected Vehicle" // Accessible description
                width={800} // Target responsive display width
                height={500} // Target responsive display height
                className="w-full h-auto object-cover rounded-xl transition-transform duration-500 group-hover:scale-[1.03]" // Smooth hover zoom
                priority // Preload priority for hero presentation
              />

              {/* Telemetry Overlay Tag - matching the screenshot's live connected feel */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#090D16]/90 backdrop-blur-md border border-[#1F2937] px-4 py-2.5 rounded-xl flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
                  <span className="text-xs font-semibold text-white">Virtual Connected Vehicle</span>
                </div>
                <span className="text-[11px] text-[#0EA5E9] font-mono bg-[#0EA5E9]/10 px-2 py-0.5 rounded border border-[#0EA5E9]/30">
                  OBD-II • Live
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================
          3. FEATURES SECTION
          Three primary feature highlight cards.
      ============================================================ */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Everything You Need to Understand Your Car
            </h2>
            <p className="text-[#9CA3AF] text-lg max-w-2xl mx-auto">
              From real-time diagnostics to AI explanations — CarSense AI gives you 
              complete visibility into your vehicle&apos;s health.
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Feature Card 1: Live Dashboard */}
            <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-6 hover:border-[#0EA5E9]/50 transition-all duration-300 group">
              <div className="w-12 h-12 bg-[#0EA5E9]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0EA5E9]/20 transition-colors duration-300">
                <svg className="w-6 h-6 text-[#0EA5E9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Live Dashboard</h3>
              <p className="text-[#9CA3AF] leading-relaxed">
                Monitor your car&apos;s speed, RPM, temperature, and fuel level 
                in real-time — displayed on a beautiful cockpit-style dashboard.
              </p>
            </div>

            {/* Feature Card 2: AI Diagnostics (Highlighted) */}
            <div className="bg-[#111827] border border-[#0EA5E9]/30 rounded-2xl p-6 hover:border-[#0EA5E9]/60 transition-all duration-300 group relative shadow-lg shadow-[#0EA5E9]/10">
              {/* Highlight badge on top of card */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0EA5E9] text-white text-xs font-bold px-3 py-1 rounded-full">
                CORE FEATURE
              </div>

              <div className="w-12 h-12 bg-[#0EA5E9]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0EA5E9]/20 transition-colors duration-300">
                <svg className="w-6 h-6 text-[#0EA5E9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">AI Diagnostics</h3>
              <p className="text-[#9CA3AF] leading-relaxed">
                When a warning appears, our AI instantly explains what it means 
                in plain English — no technical knowledge required.
              </p>
            </div>

            {/* Feature Card 3: Maintenance Tracker */}
            <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-6 hover:border-[#0EA5E9]/50 transition-all duration-300 group">
              <div className="w-12 h-12 bg-[#0EA5E9]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0EA5E9]/20 transition-colors duration-300">
                <svg className="w-6 h-6 text-[#0EA5E9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Maintenance Tracker</h3>
              <p className="text-[#9CA3AF] leading-relaxed">
                Keep track of service history, upcoming maintenance reminders, 
                and generate easy-to-read reports for your mechanic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. CTA BANNER
          Encourages user to test the simulator and dashboard.
      ============================================================ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#0EA5E9]/20 to-[#00F0FF]/10 border border-[#0EA5E9]/30 rounded-3xl p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Understand Your Car?
          </h2>
          <p className="text-[#9CA3AF] text-lg mb-8 max-w-xl mx-auto">
            Start with a virtual vehicle demo — no hardware, no car needed. 
            See how CarSense AI works right in your browser.
          </p>
          <Link href="/dashboard">
            <button className="bg-[#0EA5E9] hover:bg-[#0284C7] text-white px-10 py-4 rounded-xl text-lg font-bold transition-all duration-200 shadow-xl shadow-[#0EA5E9]/40">
              Launch Free Demo
            </button>
          </Link>
        </div>
      </section>

      {/* ============================================================
          5. FOOTER
          Shows copyright note and quick navigation links.
      ============================================================ */}
      <footer className="border-t border-[#1F2937] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

          {/* Logo in footer */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#0EA5E9] rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="font-bold">
              <span className="text-white">CarSense</span>
              <span className="text-[#0EA5E9]"> AI</span>
            </span>
          </div>

          {/* Copyright notice */}
          <p className="text-[#9CA3AF] text-sm">
            &copy; 2024 CarSense AI — Software Prototype. Vehicle data is simulated.
          </p>

          {/* Footer links */}
          <div className="flex gap-6">
            <Link href="/dashboard" className="text-[#9CA3AF] hover:text-[#0EA5E9] text-sm transition-colors">
              Dashboard
            </Link>
            <Link href="/diagnostics" className="text-[#9CA3AF] hover:text-[#0EA5E9] text-sm transition-colors">
              Diagnostics
            </Link>
            <Link href="/assistant" className="text-[#9CA3AF] hover:text-[#0EA5E9] text-sm transition-colors">
              AI Assistant
            </Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
