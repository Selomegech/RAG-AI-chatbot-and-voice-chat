import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Img,
  staticFile,
  Easing,
} from "remotion";
import { ChatWidget } from "../components/ChatWidget";
import { FeaturePanel } from "../components/FeaturePanel";
import { SupabaseIcon, GeminiIcon } from "../components/ToolIcons";

export const PropertySearch: React.FC = () => {
  const frame = useCurrentFrame();

  // Messages timeline within this scene (210 frames = 7s)
  const messages = [
    {
      role: "bot" as const,
      text: "Hi! I can help you find a place to rent or buy in Addis Ababa, and book a viewing. What are you looking for?",
      appearFrame: 0,
    },
    {
      role: "user" as const,
      text: "Show me 2-bedroom apartments for rent in Bole under ETB 40,000",
      appearFrame: 15,
    },
    {
      role: "bot" as const,
      text: "I found 2 properties matching your criteria! Here's one:\n\n📍 1149 Gerji Rd, Megenagna\n🏠 Condo · 2BR / 1BA · 110m²\n💰 ETB 22,500/mo\n✨ High ceilings, AC, balcony, marble floors\n\nWould you like to see more details or book a viewing?",
      appearFrame: 55,
      showTypingFirst: true,
      typingDuration: 30,
    },
  ];

  // Feature panel connector line animation
  const connectorProgress = interpolate(frame, [70, 110], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Pointer arrow from right panel to chat
  const arrowOpacity = interpolate(frame, [90, 105], [0, 0.7], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #001a12 0%, #003828 100%)",
        overflow: "hidden",
      }}
    >
      {/* Left side — Website with chat widget */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "62%",
          height: "100%",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            overflow: "hidden",
            borderRight: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* Hero background */}
          <Img
            src={staticFile("hero.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              filter: "brightness(0.4) blur(2px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(0,0,0,0.5), rgba(0,0,0,0.3))",
            }}
          />

          {/* Nav bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 56,
              background: "rgba(248,249,250,0.95)",
              backdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "center",
              padding: "0 40px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              zIndex: 20,
            }}
          >
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,
                fontSize: 18,
                color: "#004d3a",
              }}
            >
              Addis Ababa Realty
            </div>
          </div>

          {/* Chat Widget — positioned center-ish for better visibility */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -48%)",
              zIndex: 20,
            }}
          >
            <ChatWidget messages={messages} openFrame={0} />
          </div>
        </div>
      </div>

      {/* Right side — Feature Panel */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "38%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <FeaturePanel
          icon="🔍"
          title="Smart Property Search"
          description="RAG-powered search across 30+ listings. Ask by neighborhood, budget, bedrooms, or just describe what you want in plain language."
          appearFrame={40}
          tools={[
            {
              name: "Supabase pgvector",
              color: "#3ECF8E",
              icon: <SupabaseIcon size={20} />,
            },
            {
              name: "Gemini AI",
              color: "#8B5CF6",
              icon: <GeminiIcon size={20} />,
            },
          ]}
        />
      </div>

      {/* ── Full-width connecting arrow: from description panel to chat ── */}
      <svg
        style={{
          position: "absolute",
          top: "48%",
          left: 0,
          width: "100%",
          height: 60,
          opacity: arrowOpacity,
          pointerEvents: "none",
          zIndex: 50,
        }}
        viewBox="0 0 1920 60"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="full-arrow-search" x1="1240" y1="0" x2="720" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3ECF8E" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#90d4b9" stopOpacity="0.6" />
            <stop offset="90%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Arrow body — from right panel (x=1240) to chat area (x=720) */}
        <line
          x1={1240}
          y1={30}
          x2={1240 - connectorProgress * 520}
          y2={30}
          stroke="url(#full-arrow-search)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Arrowhead */}
        {connectorProgress > 0.9 && (
          <>
            <line
              x1={720} y1={30} x2={740} y2={14}
              stroke="#90d4b9" strokeWidth="5" strokeLinecap="round"
              opacity={interpolate(connectorProgress, [0.9, 1], [0, 0.9], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })}
            />
            <line
              x1={720} y1={30} x2={740} y2={46}
              stroke="#90d4b9" strokeWidth="5" strokeLinecap="round"
              opacity={interpolate(connectorProgress, [0.9, 1], [0, 0.9], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })}
            />
          </>
        )}
        {/* Glowing dot at leading tip */}
        {connectorProgress > 0.3 && (
          <circle
            cx={1240 - connectorProgress * 520}
            cy={30}
            r={7}
            fill="#3ECF8E"
            opacity={0.9}
            filter="drop-shadow(0 0 4px #3ECF8E)"
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};
