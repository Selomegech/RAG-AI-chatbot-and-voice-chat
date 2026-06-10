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
import { GeminiIcon } from "../components/ToolIcons";

export const HumanHandoff: React.FC = () => {
  const frame = useCurrentFrame();

  const messages = [
    {
      role: "bot" as const,
      text: "✅ All done! Your viewing is booked:\n📍 1149 Gerji Rd, Megenagna\n📅 Saturday at 2:00 PM",
      appearFrame: 0,
    },
    {
      role: "user" as const,
      text: "Can I talk to an agent?",
      appearFrame: 15,
    },
    {
      role: "bot" as const,
      text: "Of course. An agent will contact you shortly to confirm the viewing details and answer any further questions. Is there anything else you need in the meantime?",
      appearFrame: 45,
      showTypingFirst: true,
      typingDuration: 25,
    },
  ];

  // Arrow
  const arrowOpacity = interpolate(frame, [50, 70], [0, 0.8], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const connectorProgress = interpolate(frame, [50, 100], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #001a12 0%, #003828 100%)",
        overflow: "hidden",
      }}
    >
      {/* Left side */}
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
          <Img
            src={staticFile("hero.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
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

          {/* Chat Widget */}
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
          icon="👋"
          title="Human Handoff"
          description="Seamlessly escalates complex queries or specific requests to human agents when needed."
          appearFrame={30}
          tools={[
            {
              name: "Gemini AI Routing",
              color: "#8B5CF6",
              icon: <GeminiIcon size={20} />,
            },
          ]}
        />
      </div>

      {/* ── Full-width connecting arrow ── */}
      <svg
        style={{
          position: "absolute",
          top: "45%",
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
          <linearGradient id="full-arrow-handoff" x1="1240" y1="0" x2="720" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1={1240}
          y1={30}
          x2={1240 - connectorProgress * 520}
          y2={30}
          stroke="url(#full-arrow-handoff)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {connectorProgress > 0.9 && (
          <>
            <line
              x1={720} y1={30} x2={740} y2={14}
              stroke="#8B5CF6" strokeWidth="5" strokeLinecap="round"
              opacity={interpolate(connectorProgress, [0.9, 1], [0, 0.9], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })}
            />
            <line
              x1={720} y1={30} x2={740} y2={46}
              stroke="#8B5CF6" strokeWidth="5" strokeLinecap="round"
              opacity={interpolate(connectorProgress, [0.9, 1], [0, 0.9], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })}
            />
          </>
        )}
        {connectorProgress > 0.3 && (
          <circle cx={1240 - connectorProgress * 520} cy={30} r={7} fill="#8B5CF6" opacity={0.9} filter="drop-shadow(0 0 4px #8B5CF6)" />
        )}
      </svg>
    </AbsoluteFill>
  );
};
