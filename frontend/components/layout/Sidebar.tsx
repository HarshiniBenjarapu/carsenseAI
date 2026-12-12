/*
  Sidebar.tsx — The left-hand navigation bar for the CarSense AI app.
  
  This component sits on the left of every internal page:
  - Dashboard
  - Diagnostics
  - AI Assistant
  - Maintenance
  - Simulator
  
  It helps the driver quickly jump between pages.
*/

// "use client" indicates this component runs in the browser
// because we need to check which route is currently active
"use client";

import React from "react";
import Link from "next/link";
// usePathname is a Next.js hook that tells us which page the user is currently looking at
import { usePathname } from "next/navigation";

// Define the type structure for our navigation items
interface NavItem {
  name: string;        // The label shown on the button (e.g. "Dashboard")
  href: string;        // The URL path to navigate to (e.g. "/dashboard")
  icon: React.ReactNode; // The SVG icon element displayed next to the text
}

// Sidebar component definition
export default function Sidebar() {
  // Get the current URL pathname (e.g., "/dashboard")
  const pathname = usePathname();

  // List of all navigation buttons displayed in the sidebar
  const navItems: NavItem[] = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: (
        // Home / Dashboard icon
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      name: "Diagnostics",
      href: "/diagnostics",
      icon: (
        // Stethoscope / Diagnostic check icon
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      name: "AI Assistant",
      href: "/assistant",
      icon: (
        // Chatbot / AI Sparkle icon
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
    },
    {
      name: "Maintenance",
      href: "/maintenance",
      icon: (
        // Wrench / Tool icon for service
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      name: "Simulator",
      href: "/simulator",
      icon: (
        // Car telemetry / gauge icon
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
    },
  ];

  return (
    // Outer sidebar container: Fixed width of 260px, full viewport height, dark surface
    <aside className="w-64 bg-[#090D16] border-r border-[#1F2937] flex flex-col justify-between p-4 min-h-screen fixed top-0 left-0 z-40">
      
      {/* TOP SECTION: Logo + Navigation Links */}
      <div>
        {/* Brand Header */}
        <Link href="/" className="flex items-center gap-3 px-3 py-4 mb-6">
          {/* Logo Icon */}
          <div className="w-9 h-9 bg-[#0EA5E9] rounded-lg flex items-center justify-center shadow-lg shadow-[#0EA5E9]/30">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          {/* Logo Title */}
          <div className="flex flex-col">
            <span className="text-lg font-bold text-white tracking-wide">
              CarSense <span className="text-[#0EA5E9]">AI</span>
            </span>
            <span className="text-[10px] text-[#9CA3AF] tracking-wider uppercase">
              Connected Cockpit
            </span>
          </div>
        </Link>

        {/* Navigation items list */}
        <nav className="flex flex-col gap-1.5">
          {navItems.map((item) => {
            // Check if this item is the page currently being viewed
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                // If active: highlighted teal pill with white text; else: subtle gray text with hover effect
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-[#0EA5E9] text-white shadow-lg shadow-[#0EA5E9]/30 font-semibold"
                    : "text-[#9CA3AF] hover:text-white hover:bg-[#111827]"
                }`}
              >
                {/* Render the icon */}
                <span>{item.icon}</span>
                {/* Render the label */}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* BOTTOM SECTION: Live Vehicle Status Pill */}
      <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-4 flex items-center gap-3">
        {/* Pulsing indicator dot (Green = healthy) */}
        <div className="relative flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#10B981]" />
        </div>

        {/* Status text labels */}
        <div className="flex flex-col">
          <span className="text-xs text-[#9CA3AF]">Vehicle Status</span>
          <span className="text-sm font-semibold text-white">Healthy • 92%</span>
        </div>
      </div>

    </aside>
  );
}
