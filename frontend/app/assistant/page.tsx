/*
  assistant/page.tsx — PAGE 4: Mobile Conversational AI Car Health Assistant.
  
  WIRED TO LIVE GOOGLE GEMINI 3.8 FLASH BACKEND:
  1. Sends real user queries to http://localhost:8000/api/assistant/chat
  2. Google Gemini analyzes the user's question alongside the vehicle's LIVE telemetry!
  3. Displays genuine, personalized AI automotive responses in real-time.
*/

"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
// Import our pinned Mobile Bottom Navigation Bar
import MobileNav from "@/components/layout/MobileNav";
// Import live backend API functions
import { askAIAssistant, fetchLiveTelemetry, LiveTelemetry } from "@/lib/api";

interface ChatMessage {
  id: string;               // Unique message ID
  sender: "user" | "ai";    // "user" or "ai"
  text: string;             // Message body
  timestamp: string;        // Formatted time
  suggestedAction?: {       // Action button
    label: string;
    href: string;
  };
}

export default function MobileAssistantPage() {
  const [inputText, setInputText] = useState<string>("");
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Live telemetry state for the top context bar
  const [telemetry, setTelemetry] = useState<LiveTelemetry | null>(null);

  // Initial chat history
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      sender: "ai",
      text: "Hello Harshini! I am your CarSense Copilot, powered by Google Gemini. I am monitoring your Apex CyberSedan in real-time. How can I assist you with your car today?",
      timestamp: "Just now",
      suggestedAction: {
        label: "Check Diagnostics Center →",
        href: "/diagnostics",
      },
    },
  ]);

  // Quick inquiry chips
  const quickQuestions: string[] = [
    "Why is my engine shaking while idling?",
    "Is my car safe to drive with P0301?",
    "How much does a spark plug repair cost?",
    "What should I tell my mechanic?",
  ];

  // Fetch telemetry context on page load
  useEffect(() => {
    fetchLiveTelemetry()
      .then((data) => setTelemetry(data))
      .catch((err) => console.error("Telemetry load error:", err));
  }, []);

  // Smooth auto-scroll to the bottom of the chat stream
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  /*
    handleSendMessage:
    Sends query to our FastAPI backend -> Google Gemini 3.8 Flash!
  */
  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const timeString = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    // 1. Add User Message to UI
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: timeString,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsThinking(true);

    try {
      // 2. Call real Google Gemini backend!
      const data = await askAIAssistant(query);

      // Check if query is related to diagnostic code or maintenance
      let action: { label: string; href: string } | undefined = undefined;
      const lower = query.toLowerCase();
      if (lower.includes("p0301") || lower.includes("misfire") || lower.includes("code") || lower.includes("diagnostic")) {
        action = { label: "View P0301 Diagnostic Report →", href: "/diagnostics" };
      } else if (lower.includes("cost") || lower.includes("service") || lower.includes("maintenance")) {
        action = { label: "Open Service Tracker →", href: "/maintenance" };
      }

      // 3. Add genuine Gemini AI response
      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.ai_response,
        timestamp: timeString,
        suggestedAction: action,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error("Gemini API call failed:", err);
      // Fallback message
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: "ai",
        text: "I experienced a brief connection interruption to the vehicle intelligence server. Please ensure the backend server is running on port 8000 and try again.",
        timestamp: timeString,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "msg-reset",
        sender: "ai",
        text: "Chat cleared! What else would you like to ask about your vehicle?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F3F4F6] flex flex-col justify-between">

      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-28 flex-1 flex flex-col h-screen">

        {/* 1. Header */}
        <header className="flex items-center justify-between py-2.5 mb-2 border-b border-[#1F2937]/80 shrink-0">
          <Link
            href="/dashboard"
            className="w-8 h-8 rounded-xl bg-[#111827] border border-[#1F2937] flex items-center justify-center text-[#9CA3AF] hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#0EA5E9] to-[#8B5CF6] flex items-center justify-center text-white text-xs font-bold shadow-md shadow-[#0EA5E9]/30">
              🤖
            </div>
            <div className="text-left">
              <h1 className="text-xs font-bold text-white tracking-tight flex items-center gap-1.5">
                CarSense Copilot
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
              </h1>
              <p className="text-[10px] text-[#0EA5E9] font-mono">Google Gemini 3.8 Flash • Live</p>
            </div>
          </div>

          <button
            onClick={handleClearChat}
            className="p-1.5 text-[#9CA3AF] hover:text-white transition-colors rounded-lg text-[10px]"
            title="Clear Chat"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </header>

        {/* 2. Live Telemetry Context Pill */}
        <div className="mb-2.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#1F2937] flex items-center justify-between text-[10px] shrink-0">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${telemetry?.active_dtc ? "bg-[#EF4444] animate-ping" : "bg-[#10B981]"}`} />
            <span className="text-[#9CA3AF]">Live Context:</span>
            <span className="font-mono text-white font-semibold">
              {telemetry?.active_dtc ? `DTC ${telemetry.active_dtc} Active` : "Nominal Health"}
            </span>
          </div>
          <span className="text-[#0EA5E9] font-mono font-semibold">
            {telemetry ? `${telemetry.coolant_temp_c}°C • ${telemetry.fuel_level_pct}% Fuel` : "Connecting..."}
          </span>
        </div>

        {/* 3. Horizontal Scrollable Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-2 no-scrollbar shrink-0">
          {quickQuestions.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip)}
              className="whitespace-nowrap px-3 py-1.5 rounded-xl bg-[#111827] hover:bg-[#0EA5E9]/15 border border-[#1F2937] hover:border-[#0EA5E9] text-[11px] text-[#9CA3AF] hover:text-white transition-all active:scale-95 shrink-0"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* 4. Chat Message Stream */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1 py-1">
          {messages.map((msg) => {
            const isUser = msg.sender === "user";

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-md ${
                    isUser
                      ? "bg-[#0EA5E9] text-white rounded-br-none shadow-[#0EA5E9]/20"
                      : "bg-[#111827] text-[#F3F4F6] border border-[#1F2937] rounded-bl-none"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  {msg.suggestedAction && (
                    <Link href={msg.suggestedAction.href} className="block mt-2.5">
                      <button className="w-full text-left bg-[#090D16] hover:bg-[#0EA5E9]/20 border border-[#0EA5E9]/40 text-[#0EA5E9] px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center justify-between">
                        <span>{msg.suggestedAction.label}</span>
                        <span>→</span>
                      </button>
                    </Link>
                  )}
                </div>

                <span className="text-[9px] text-[#9CA3AF] px-1 mt-1">
                  {msg.timestamp}
                </span>
              </div>
            );
          })}

          {/* AI Thinking Animation */}
          {isThinking && (
            <div className="flex items-center gap-1.5 bg-[#111827] border border-[#1F2937] px-3.5 py-2 rounded-2xl rounded-bl-none w-16">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] animate-bounce [animation-delay:0.4s]" />
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 5. Mobile Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="pt-2 shrink-0"
        >
          <div className="relative flex items-center">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask anything about your car..."
              className="w-full bg-[#111827] border border-[#1F2937] focus:border-[#0EA5E9] rounded-2xl py-3 pl-4 pr-12 text-xs text-white placeholder-[#9CA3AF] outline-none transition-all shadow-lg"
            />

            <button
              type="submit"
              disabled={!inputText.trim() || isThinking}
              className={`absolute right-1.5 w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                inputText.trim() && !isThinking
                  ? "bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/40 active:scale-95"
                  : "bg-[#1F2937] text-[#9CA3AF] cursor-not-allowed"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>

      </div>

      <MobileNav />

    </div>
  );
}
