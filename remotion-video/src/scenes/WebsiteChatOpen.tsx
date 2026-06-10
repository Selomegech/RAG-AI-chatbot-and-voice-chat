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
import { Cursor } from "../components/Cursor";

export const WebsiteChatOpen: React.FC = () => {
  const frame = useCurrentFrame();

  // Timeline:
  // 0-20: Website hero fades in
  // 20-45: Cursor moves to chat bubble
  // 45: Click
  // 55-120: Widget opens with greeting

  // Website fade in
  const siteOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Chat bubble pulse
  const bubblePulse = interpolate(
    Math.sin(frame * 0.12),
    [-1, 1],
    [0.95, 1.05]
  );

  // Callout tooltip visibility (disappears on click)
  const calloutOpacity =
    frame < 45
      ? interpolate(frame, [10, 20], [0, 1], {
          extrapolateRight: "clamp",
          extrapolateLeft: "clamp",
        })
      : interpolate(frame, [45, 52], [1, 0], {
          extrapolateRight: "clamp",
          extrapolateLeft: "clamp",
        });

  // Right-side intro text
  const introOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const introY = interpolate(frame, [15, 30], [20, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // After widget opens, change the right side text
  const exploreOpacity =
    frame >= 70
      ? interpolate(frame, [70, 85], [0, 1], {
          extrapolateRight: "clamp",
          extrapolateLeft: "clamp",
        })
      : 0;

  const greetingMessages = [
    {
      role: "bot" as const,
      text: "Hi! I can help you find a place to rent or buy in Addis Ababa, and book a viewing. What are you looking for?",
      appearFrame: 60,
      showTypingFirst: false,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #001a12 0%, #003828 100%)",
        overflow: "hidden",
      }}
    >
      {/* Left side — Website recreation */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "62%",
          height: "100%",
          opacity: siteOpacity,
        }}
      >
        {/* Website screenshot/recreation */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            overflow: "hidden",
            borderRight: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* Hero background image */}
          <Img
            src={staticFile("hero.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(0,0,0,0.6), transparent)",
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
              justifyContent: "space-between",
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
            <div style={{ display: "flex", gap: 24, fontSize: 13, fontWeight: 600, fontFamily: "Inter, sans-serif", color: "#6f7974" }}>
              <span style={{ color: "#004d3a", borderBottom: "2px solid #004d3a", paddingBottom: 2 }}>Buy</span>
              <span>Rent</span>
              <span>Sell</span>
              <span>About Us</span>
            </div>
          </div>

          {/* Hero text */}
          <div
            style={{
              position: "absolute",
              top: 140,
              left: 48,
              maxWidth: 500,
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,
                fontSize: 38,
                color: "#ffffff",
                lineHeight: 1.2,
                marginBottom: 12,
              }}
            >
              Find Your Dream Home in Addis Ababa
            </div>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                color: "rgba(255,255,255,0.85)",
                lineHeight: 1.6,
                maxWidth: 420,
              }}
            >
              Experience luxury living with curated properties in the heart of
              Ethiopia.
            </div>
          </div>

          {/* AI Chat CTA Card on hero */}
          <div
            style={{
              position: "absolute",
              bottom: 160,
              left: 48,
              width: 420,
              background: "rgba(255,255,255,0.13)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: 16,
              padding: 20,
              zIndex: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#1f6f5c,#90d4b9)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
                  <path d="M21 11.5c0 4.694-4.03 8.5-9 8.5a9.7 9.7 0 0 1-3.5-.65L3 21l1.7-4.55A8.2 8.2 0 0 1 3 11.5C3 6.806 7.03 3 12 3s9 3.806 9 8.5z" />
                </svg>
              </div>
              <div>
                <div style={{ color: "white", fontWeight: 700, fontSize: 13 }}>AI Property Assistant</div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
                  Online · replies instantly
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
              {["🏘 Villas in Bole", "💰 Under 40K/mo", "📅 Book a viewing"].map((chip) => (
                <span
                  key={chip}
                  style={{
                    background: "rgba(255,255,255,0.18)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    color: "white",
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: 999,
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>
            <div
              style={{
                background: "linear-gradient(135deg,#1f6f5c,#246a54)",
                color: "white",
                textAlign: "center",
                padding: "10px 0",
                borderRadius: 10,
                fontWeight: 700,
                fontSize: 13,
                boxShadow: "0 4px 20px rgba(31,111,92,0.5)",
              }}
            >
              💬 Chat with our AI Agent →
            </div>
          </div>

          {/* Voice button (on the page) */}
          <div
            style={{
              position: "absolute",
              bottom: 24,
              right: 90,
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 18px",
              borderRadius: 30,
              background: "#1f6f5c",
              color: "#ffffff",
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "Inter, sans-serif",
              boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
              zIndex: 15,
            }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z" />
            </svg>
            Talk to an agent
          </div>

          {/* Chat bubble (bottom-right) */}
          <div
            style={{
              position: "absolute",
              bottom: 24,
              right: 20,
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: "#1f6f5c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
              transform: `scale(${bubblePulse})`,
              zIndex: 15,
            }}
          >
            <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
              <path d="M21 11.5c0 4.694-4.03 8.5-9 8.5a9.7 9.7 0 0 1-3.5-.65L3 21l1.7-4.55A8.2 8.2 0 0 1 3 11.5C3 6.806 7.03 3 12 3s9 3.806 9 8.5z" />
            </svg>
          </div>

          {/* Callout tooltip */}
          <div
            style={{
              position: "absolute",
              bottom: 86,
              right: 14,
              width: 190,
              background: "white",
              borderRadius: 14,
              padding: "10px 12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
              fontSize: 12,
              fontWeight: 500,
              color: "#1a1a1a",
              lineHeight: 1.45,
              opacity: calloutOpacity,
              zIndex: 16,
            }}
          >
            👋 Ask our <strong>AI Agent</strong> to find your perfect property!
            <div
              style={{
                position: "absolute",
                bottom: -7,
                right: 22,
                width: 0,
                height: 0,
                borderLeft: "7px solid transparent",
                borderRight: "7px solid transparent",
                borderTop: "7px solid white",
              }}
            />
          </div>

          {/* Chat Widget */}
          <div
            style={{
              position: "absolute",
              bottom: 86,
              right: 10,
              zIndex: 20,
            }}
          >
            <ChatWidget messages={greetingMessages} openFrame={55} />
          </div>
        </div>
      </div>

      {/* Right side — intro text */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "38%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 48px",
        }}
      >
        {/* Initial text */}
        <div
          style={{
            opacity: frame < 70 ? introOpacity : interpolate(frame, [70, 80], [1, 0], { extrapolateRight: "clamp" }),
            transform: `translateY(${introY}px)`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              fontFamily: "Montserrat, sans-serif",
              color: "#ffffff",
              marginBottom: 16,
              lineHeight: 1.3,
            }}
          >
            Meet the AI Agent
          </div>
          <div
            style={{
              fontSize: 16,
              fontFamily: "Inter, sans-serif",
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.7,
            }}
          >
            Always online. Searches properties, books viewings, and connects you to a human — all through chat or voice.
          </div>
        </div>

        {/* After widget opens */}
        <div
          style={{
            position: "absolute",
            opacity: exploreOpacity,
            textAlign: "center",
            padding: "0 48px",
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 12 }}>✨</div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              fontFamily: "Montserrat, sans-serif",
              color: "#ffffff",
              marginBottom: 12,
              lineHeight: 1.3,
            }}
          >
            Let's explore what this AI can do
          </div>
          <div
            style={{
              fontSize: 15,
              fontFamily: "Inter, sans-serif",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            5 powerful features, one conversation
          </div>
        </div>
      </div>

      {/* Cursor animation */}
      <Cursor
        fromX={500}
        fromY={400}
        x={1145}
        y={960}
        moveStartFrame={18}
        moveDuration={22}
        clickFrame={42}
        visible={frame < 70}
      />
    </AbsoluteFill>
  );
};
