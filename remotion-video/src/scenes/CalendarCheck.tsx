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
import { GoogleCalendarIcon } from "../components/ToolIcons";

export const CalendarCheck: React.FC = () => {
  const frame = useCurrentFrame();

  const messages = [
    {
      role: "bot" as const,
      text: "📍 1149 Gerji Rd, Megenagna — 2BR/1BA Condo, ETB 22,500/mo. Would you like to see it or book a viewing?",
      appearFrame: 0,
    },
    {
      role: "user" as const,
      text: "Can I see this on Saturday?",
      appearFrame: 20,
    },
    {
      role: "bot" as const,
      text: "Let me check availability for Saturday... ✅ These slots are open:\n\n🕙 10:00 AM\n🕑 2:00 PM\n🕓 4:00 PM\n\nWhich time works best for you?",
      appearFrame: 50,
      showTypingFirst: true,
      typingDuration: 25,
    },
  ];

  // Mini calendar animation
  const calendarAppear = interpolate(frame, [75, 95], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const calendarScale = interpolate(frame, [75, 95], [0.85, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Arrow
  const arrowOpacity = interpolate(frame, [60, 80], [0, 0.8], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const connectorProgress = interpolate(frame, [60, 110], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Days of the week for mini calendar
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  // Google brand colors for calendar
  const googleColors = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

  // Saturday slots highlight animation
  const slotHighlight = (index: number) => {
    const delay = 100 + index * 10;
    return interpolate(frame, [delay, delay + 10], [0, 1], {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
    });
  };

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
              background: "linear-gradient(to right, rgba(0,0,0,0.5), rgba(0,0,0,0.3))",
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
            <div style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 18, color: "#004d3a" }}>
              Addis Ababa Realty
            </div>
          </div>

          {/* Chat Widget */}
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -48%)", zIndex: 20 }}>
            <ChatWidget messages={messages} openFrame={0} />
          </div>
        </div>
      </div>

      {/* Right side — Feature Panel + Mini Calendar */}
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
          icon="📅"
          title="Calendar Availability"
          description="Real-time Google Calendar integration. Checks agent availability before suggesting viewing times."
          appearFrame={40}
          tools={[
            {
              name: "Google Calendar",
              color: "#4285F4",
              icon: <GoogleCalendarIcon size={20} />,
            },
          ]}
        />

        {/* Mini Calendar visual — Google branded */}
        <div
          style={{
            opacity: calendarAppear,
            transform: `scale(${calendarScale})`,
            margin: "0 36px",
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(8px)",
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.1)",
            overflow: "hidden",
          }}
        >
          {/* Google-colored top bar */}
          <div
            style={{
              height: 5,
              display: "flex",
            }}
          >
            {googleColors.map((c, i) => (
              <div key={i} style={{ flex: 1, background: c }} />
            ))}
          </div>

          <div style={{ padding: 18 }}>
            {/* Month header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 16 }}>‹</span>
              <span
                style={{
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: 14,
                  fontFamily: "Inter, sans-serif",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <GoogleCalendarIcon size={16} />
                June 2025
              </span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 16 }}>›</span>
            </div>

            {/* Day headers */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 8 }}>
              {days.map((d, i) => (
                <div
                  key={i}
                  style={{
                    textAlign: "center",
                    fontSize: 11,
                    fontWeight: 600,
                    color: i === 0 ? "#EA4335" : i === 6 ? "#4285F4" : "rgba(255,255,255,0.45)",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
              {Array.from({ length: 30 }, (_, i) => {
                const day = i + 1;
                const col = (i + 6) % 7;
                const isSaturday = col === 6;
                const isSunday = col === 0;
                const isHighlighted = isSaturday && day <= 28;
                const highlight = isHighlighted ? slotHighlight(Math.floor(i / 7)) : 0;

                // Cycle Google colors for highlighted Saturdays
                const satColorIndex = Math.floor(i / 7) % googleColors.length;
                const satColor = googleColors[satColorIndex];

                return (
                  <div
                    key={i}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      fontFamily: "Inter, sans-serif",
                      fontWeight: isHighlighted ? 700 : 400,
                      color: isHighlighted
                        ? "#ffffff"
                        : isSunday
                        ? "rgba(234,67,53,0.6)"
                        : "rgba(255,255,255,0.45)",
                      background: isHighlighted
                        ? `${satColor}${Math.round(highlight * 153).toString(16).padStart(2, "0")}`
                        : "transparent",
                      border: isHighlighted
                        ? `1.5px solid ${satColor}${Math.round(highlight * 204).toString(16).padStart(2, "0")}`
                        : "1px solid transparent",
                      boxShadow: isHighlighted && highlight > 0.5
                        ? `0 0 12px ${satColor}40`
                        : "none",
                    }}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Full-width connecting arrow: from description panel to chat ── */}
      {/* This SVG spans from right panel edge to near the chat widget */}
      <svg
        style={{
          position: "absolute",
          top: "40%",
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
          <linearGradient id="full-arrow-cal" x1="1240" y1="0" x2="720" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4285F4" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#4285F4" stopOpacity="0.5" />
            <stop offset="90%" stopColor="#34A853" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Arrow body */}
        <line
          x1={1240}
          y1={30}
          x2={1240 - connectorProgress * 520}
          y2={30}
          stroke="url(#full-arrow-cal)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Arrowhead */}
        {connectorProgress > 0.9 && (
          <>
            <line
              x1={720} y1={30} x2={740} y2={14}
              stroke="#34A853" strokeWidth="5" strokeLinecap="round"
              opacity={interpolate(connectorProgress, [0.9, 1], [0, 0.9], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })}
            />
            <line
              x1={720} y1={30} x2={740} y2={46}
              stroke="#34A853" strokeWidth="5" strokeLinecap="round"
              opacity={interpolate(connectorProgress, [0.9, 1], [0, 0.9], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })}
            />
          </>
        )}
        {/* Glowing dot at the leading tip */}
        {connectorProgress > 0.3 && (
          <circle
            cx={1240 - connectorProgress * 520}
            cy={30}
            r={7}
            fill="#4285F4"
            opacity={0.9}
            filter="drop-shadow(0 0 4px #4285F4)"
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};
