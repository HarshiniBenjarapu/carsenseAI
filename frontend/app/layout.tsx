/*
  layout.tsx — This is the ROOT LAYOUT of the entire CarSense AI website.
  
  Think of it like a "frame" around every page.
  Whatever you put here appears on EVERY page (like a nav bar or footer).
  
  Next.js automatically wraps every page with this layout.
*/

// Import the font and metadata tools from Next.js
import type { Metadata } from "next";   // Metadata = the page title and description shown in browser tab

// Import our global CSS styles — this applies dark theme to everything
import "./globals.css";

/* 
  Metadata — this is what shows up in the browser tab and 
  when someone shares your website on social media.
*/
export const metadata: Metadata = {
  // The name shown in the browser tab
  title: "CarSense AI — Intelligent Car Health Assistant",

  // Description shown in Google search results when someone finds your site
  description: "AI-powered connected-car health and maintenance assistant. Understand your car's diagnostics in plain language.",
};

/* 
  RootLayout — This is the main wrapper component that wraps EVERY page.
  
  "children" here means "whatever page the user is currently on".
  For example: if user visits /dashboard, the dashboard page content 
  will replace {children} here.
  
  It's like a picture frame — the frame stays the same, only the picture changes.
*/
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode; // children = any page content that gets inserted here
}>) {
  return (
    /*
      <html lang="en"> — Sets the language of the website to English.
      This helps screen readers and search engines understand our site.
      
      className="dark" — Forces dark mode on the entire website.
      Our dark theme colors from globals.css will be active everywhere.
    */
    <html lang="en" className="dark">
      {/*
        <body> — The actual visible content of every page lives inside here.
        
        "antialiased" — a Tailwind class that makes fonts look smoother on screen.
        "bg-background" — uses our dark background color (#090D16) from globals.css.
        "text-foreground" — uses our light text color (#F3F4F6) from globals.css.
        "min-h-screen" — makes sure the page is always at least as tall as the screen.
      */}
      <body className="antialiased bg-background text-foreground min-h-screen">
        {/*
          {children} — This is where each page's content appears.
          Every time user navigates to a different page, 
          this gets replaced with that page's content.
          The layout (this file) stays the same.
        */}
        {children}
      </body>
    </html>
  );
}
