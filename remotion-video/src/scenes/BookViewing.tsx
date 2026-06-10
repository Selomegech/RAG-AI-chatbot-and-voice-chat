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
import {
  GoogleCalendarIcon,
  GmailIcon,
  GoogleSheetsIcon,
} from "../components/ToolIcons";

export const BookViewing: React.FC = () => {
  const frame = useCurrentFrame();

  const messages = [
    {
      role: "bot" as const,
      text: "✅ These slots are open:\n🕙 10:00 AM  🕑 2:00 PM  🕓 4:00 PM\n\nWhich time works best?",
      appearFrame: 0,
    },
    {
      role: "user" as const,
      text: "Book me at 2 PM. My name is Sarah, phone +251911223344, email sarah@email.com",
      appearFrame: 15,
    },
    {
      role: "bot" as const,
      text: "✅ All done! Your viewing is booked:\n\n📍 1149 Gerji Rd, Megenagna\n📅 Saturday at 2:00 PM\n👤 Sarah · +251911223344\n\n✉️ A confirmation email is on its way!",
      appearFrame: 50,
      showTypingFirst: true,
      typingDuration: 25,
    },
  ];

  // Arrow
  const arrowOpacity = interpolate(frame, [55, 75], [0, 0.8], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const connectorProgress = interpolate(frame, [55, 105], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Email notification slide-in
  const emailAppear = interpolate(frame, [100, 115], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const emailSlide = interpolate(frame, [100, 115], [30, 0], {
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
          icon="✅"
          title="Instant Booking"
          description="Books the viewing, creates a calendar event, logs the lead in Sheets, and sends a confirmation email — all in one step."
          appearFrame={40}
          tools={[
            {
              name: "Google Calendar",
              color: "#4285F4",
              icon: <GoogleCalendarIcon size={20} />,
            },
            {
              name: "Gmail",
              color: "#EA4335",
              icon: <GmailIcon size={20} />,
            },
            {
              name: "Google Sheets",
              color: "#0F9D58",
              icon: <GoogleSheetsIcon size={20} />,
            },
          ]}
        />

        {/* Mock email notification */}
        <div
          style={{
            opacity: emailAppear,
            transform: `translateY(${emailSlide}px)`,
            margin: "12px 36px 0",
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(8px)",
            borderRadius: 14,
            border: "1px solid rgba(255,255,255,0.12)",
            padding: 16,
            overflow: "hidden",
          }}
        >
          {/* Red Gmail bar */}
          <div style={{ height: 3, background: "#EA4335", borderRadius: 2, marginBottom: 12 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <GmailIcon size={20} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#ffffff", fontFamily: "Inter, sans-serif" }}>
                Booking Confirmed ✉️
              </div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", fontFamily: "Inter, sans-serif" }}>
                to: sarah@email.com
              </div>
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.6)",
              fontFamily: "Inter, sans-serif",
              lineHeight: 1.5,
              borderTop: "1px solid rgba(255,255,255,0.1)",
              paddingTop: 10,
            }}
          >
            Hi Sarah, your viewing at 1149 Gerji Rd is confirmed for Saturday at 2:00 PM. See you there!
          </div>
        </div>
      </div>

      {/* ── Full-width connecting arrow ── */}
      <svg
        style={{
          position: "absolute",
          top: "42%",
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
          <linearGradient id="full-arrow-book" x1="1240" y1="0" x2="720" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4285F4" stopOpacity="0.85" />
            <stop offset="30%" stopColor="#EA4335" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#0F9D58" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0F9D58" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1={1240}
          y1={30}
          x2={1240 - connectorProgress * 520}
          y2={30}
          stroke="url(#full-arrow-book)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {connectorProgress > 0.9 && (
          <>
            <line
              x1={720} y1={30} x2={740} y2={14}
              stroke="#0F9D58" strokeWidth="5" strokeLinecap="round"
              opacity={interpolate(connectorProgress, [0.9, 1], [0, 0.9], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })}
            />
            <line
              x1={720} y1={30} x2={740} y2={46}
              stroke="#0F9D58" strokeWidth="5" strokeLinecap="round"
              opacity={interpolate(connectorProgress, [0.9, 1], [0, 0.9], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })}
            />
          </>
        )}
        {connectorProgress > 0.3 && (
          <circle cx={1240 - connectorProgress * 520} cy={30} r={7} fill="#EA4335" opacity={0.9} filter="drop-shadow(0 0 4px #EA4335)" />
        )}
      </svg>
    </AbsoluteFill>
  );
};
