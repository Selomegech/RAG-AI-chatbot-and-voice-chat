import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Img,
  staticFile,
  Easing,
} from "remotion";
import { FeaturePanel } from "../components/FeaturePanel";
import { GmailIcon, N8nIcon } from "../components/ToolIcons";

export const AgentNotification: React.FC = () => {
  const frame = useCurrentFrame();

  // Background fade in from previous scene (website stays)
  const siteOpacity = 1; // It's already there from previous scenes

  // Email Card Animations
  const emailCardSlide = interpolate(frame, [10, 30], [50, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const emailCardOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Pulse effect on the "New" badge
  const badgePulse = interpolate(
    Math.sin((frame - 30) * 0.15),
    [-1, 1],
    [0.8, 1]
  );

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #001a12 0%, #003828 100%)",
        overflow: "hidden",
      }}
    >
      {/* Left side — Website background + Agent Email UI */}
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
          {/* Blurred Website Background */}
          <Img
            src={staticFile("hero.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.3) blur(6px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.4))",
            }}
          />

          {/* Agent Email Notification Card */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, calc(-50% + ${emailCardSlide}px))`,
              opacity: emailCardOpacity,
              width: 500,
              background: "#ffffff",
              borderRadius: 16,
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              overflow: "hidden",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {/* Header */}
            <div style={{ background: "#f8f9fa", padding: "16px 24px", borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "center", gap: 12 }}>
              <GmailIcon size={24} />
              <div style={{ fontWeight: 600, color: "#1f2937", fontSize: 16 }}>Agent Inbox</div>
            </div>

            {/* Email Content */}
            <div style={{ padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 20, color: "#111827", marginBottom: 6 }}>
                    New Viewing Booked! 🎉
                  </div>
                  <div style={{ color: "#6b7280", fontSize: 14 }}>
                    From: <strong>AI Assistant</strong> • Just now
                  </div>
                </div>
                <div
                  style={{
                    background: "#fee2e2",
                    color: "#dc2626",
                    padding: "4px 10px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    transform: `scale(${frame > 30 ? badgePulse : 1})`,
                  }}
                >
                  NEW LEAD
                </div>
              </div>

              <div style={{ background: "#f3f4f6", padding: 16, borderRadius: 12, marginBottom: 16 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                  <span style={{ color: "#4b5563", width: 80 }}>Client:</span>
                  <strong style={{ color: "#111827" }}>Sarah</strong>
                </div>
                <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                  <span style={{ color: "#4b5563", width: 80 }}>Contact:</span>
                  <strong style={{ color: "#111827" }}>+251911223344</strong>
                </div>
                <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                  <span style={{ color: "#4b5563", width: 80 }}>Property:</span>
                  <strong style={{ color: "#111827" }}>1149 Gerji Rd, Megenagna</strong>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ color: "#4b5563", width: 80 }}>Time:</span>
                  <strong style={{ color: "#111827" }}>Saturday @ 2:00 PM</strong>
                </div>
              </div>
              
              <div style={{ color: "#4b5563", fontSize: 14, lineHeight: 1.5 }}>
                The AI has already added this to your Google Calendar and confirmed the time with the client.
              </div>
            </div>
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
          icon="📬"
          title="Instant Agent Alerts"
          description="Automatically emails the assigned real estate agent the moment a buyer books a showing or submits an inquiry."
          appearFrame={20}
          tools={[
            {
              name: "Gmail Routing",
              color: "#EA4335",
              icon: <GmailIcon size={20} />,
            },
            {
              name: "n8n Automation",
              color: "#EA4B71",
              icon: <N8nIcon size={20} />,
            }
          ]}
        />
      </div>

      {/* ── Full-width connecting arrow ── */}
      <svg
        style={{
          position: "absolute",
          top: "42%",
          left: 0,
          width: "100%",
          height: 60,
          opacity: interpolate(frame, [30, 50], [0, 0.8], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }),
          pointerEvents: "none",
          zIndex: 50,
        }}
        viewBox="0 0 1920 60"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="full-arrow-agent" x1="1240" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EA4335" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#EA4335" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#EA4335" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        <line
          x1={1240}
          y1={30}
          x2={1240 - interpolate(frame, [30, 80], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp", easing: Easing.out(Easing.cubic) }) * 440}
          y2={30}
          stroke="url(#full-arrow-agent)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        
        {frame > 75 && (
          <circle 
            cx={800} 
            cy={30} 
            r={7} 
            fill="#EA4335" 
            opacity={0.9} 
            filter="drop-shadow(0 0 4px #EA4335)" 
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};
