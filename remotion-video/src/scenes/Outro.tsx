import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import { N8nIcon, GeminiIcon, SupabaseIcon, VapiIcon } from "../components/ToolIcons";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();

  // Background fade in (over first 20 frames)
  const bgOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Background gradient pulse
  const bgShift = interpolate(frame, [0, 150], [0, 20], {
    extrapolateRight: "clamp",
  });

  // Main CTA animation
  const titleOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const titleY = interpolate(frame, [20, 40], [30, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Tool badges container
  const toolsOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const toolsY = interpolate(frame, [40, 60], [20, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Contact info animation
  const contactOpacity = interpolate(frame, [70, 90], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "transparent" }}>
      {/* Solid background fading in over the previous scene */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(${135 + bgShift}deg, #001a12 0%, #003828 40%, #004d3a 80%, #1f6f5c 100%)`,
          opacity: bgOpacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Glow effect */}
        <div
          style={{
            position: "absolute",
            width: 800,
            height: 800,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(144,212,185,0.15) 0%, transparent 60%)",
            opacity: interpolate(Math.sin(frame * 0.05), [-1, 1], [0.5, 1]),
          }}
        />

        <div style={{ zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* Main CTA */}
          <div
            style={{
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
              textAlign: "center",
              marginBottom: 48,
            }}
          >
            <div
              style={{
                fontSize: 56,
                fontWeight: 800,
                fontFamily: "Montserrat, sans-serif",
                color: "#ffffff",
                marginBottom: 16,
                letterSpacing: "-0.02em",
              }}
            >
              Elevate Your Real Estate
            </div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 500,
                fontFamily: "Inter, sans-serif",
                color: "rgba(255,255,255,0.8)",
              }}
            >
              Custom AI Agents for web, chat, and voice.
            </div>
          </div>

          {/* Tools / Tech Stack */}
          <div
            style={{
              opacity: toolsOpacity,
              transform: `translateY(${toolsY}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontSize: 20,
                fontFamily: "Inter, sans-serif",
                color: "rgba(255,255,255,0.5)",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: 36,
              }}
            >
              Powered By
            </div>
            <div style={{ display: "flex", gap: 32 }}>
              {[
                { name: "n8n", color: "#EA4B71", icon: <N8nIcon size={40} /> },
                { name: "Gemini", color: "#8B5CF6", icon: <GeminiIcon size={40} /> },
                { name: "Supabase", color: "#3ECF8E", icon: <SupabaseIcon size={40} /> },
                { name: "Vapi", color: "#6366F1", icon: <VapiIcon size={40} /> },
              ].map((tool, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    background: "rgba(255,255,255,0.08)",
                    backdropFilter: "blur(12px)",
                    borderRadius: 24,
                    padding: "20px 32px",
                    border: "1px solid rgba(255,255,255,0.15)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                  }}
                >
                  {tool.icon}
                  <span
                    style={{
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#ffffff",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
