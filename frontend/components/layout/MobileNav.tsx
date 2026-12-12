/*
  MobileNav.tsx — The Mobile-First Bottom Navigation Bar (App Dock).
  
  In mobile apps, the most important navigation sits at the BOTTOM 
  where user thumbs can easily tap it (Thumb Zone design).
  
  This bar stays pinned to the bottom of the screen across all pages.
*/

// "use client" tells Next.js this component runs on the client-side (in the browser)
// because we need to check the active URL path to highlight the current tab.
"use client";

import React from "react";
import Link from "next/link";
// usePathname tells us which route the user is currently looking at (e.g. "/dashboard")
import { usePathname } from "next/navigation";

// Define TypeScript structure for each mobile navigation tab item
interface NavTab {
  name: string;        // Display label (e.g. "Home", "Diagnostics")
  href: string;        // URL destination
  icon: React.ReactNode; // SVG icon graphic
}

export default function MobileNav() {
  // Get current active URL path
  const pathname = usePathname();

  // List of primary mobile tabs (Home, Diagnostics, AI Assistant, Maintenance)
  const tabs: NavTab[] = [
    {
      name: "Home",
      href: "/dashboard",
      icon: (
        // Car / Home dashboard icon
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      name: "Diagnostics",
      href: "/diagnostics",
      icon: (
        // Diagnostic scan / Stethoscope icon
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      name: "AI Assist",
      href: "/assistant",
      icon: (
        // AI Chat speech bubble icon
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
    },
    {
      name: "Service",
      href: "/maintenance",
      icon: (
        // Wrench maintenance icon
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  return (
    // Fixed bottom dock container: Sticks to the very bottom, blurred glass dark background
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none pb-2 sm:pb-4 px-3">
      {/* 
        Inner navigation bar:
        - Maximum width fits phone screen perfectly (max-w-md = 448px)
        - Pointer events auto so only the bar itself receives touches
        - Rounded corners, dark slate surface with border and glowing shadow
      */}
      <nav className="pointer-events-auto w-full max-w-md bg-[#090D16]/95 backdrop-blur-xl border border-[#1F2937] rounded-2xl py-2 px-3 shadow-2xl shadow-black/80 flex items-center justify-around">
        {tabs.map((tab) => {
          // Check if this tab is the page currently being viewed
          const isActive = pathname === tab.href;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              // Touch-friendly target area with active teal glow indicator
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "text-[#0EA5E9]" // Active tab color: Electric Teal
                  : "text-[#9CA3AF] hover:text-white" // Inactive tab color: Muted Gray
              }`}
            >
              {/* Tab Icon with active scale animation */}
              <div className={`transition-transform duration-200 ${isActive ? "scale-110" : ""}`}>
                {tab.icon}
              </div>

              {/* Tab text label */}
              <span className={`text-[11px] mt-1 tracking-tight ${
                isActive ? "font-bold text-white" : "font-medium"
              }`}>
                {tab.name}
              </span>

              {/* Little active indicator dot below icon */}
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] mt-0.5 shadow-sm shadow-[#0EA5E9]" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
