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
import { Cursor } from "../components/Cursor";
import { VapiIcon, ElevenLabsIcon } from "../components/ToolIcons";

export const VoiceCall: React.FC = () => {
  const frame = useCurrentFrame();

  // Timeline (210 frames = 7s):
  // 0-30: Widget fades out, cursor moves from chat to voice button
  // 40: Click voice button
  // 45+: Voice button turns red + pulsing
  // 50+: Right panel slides in with Voice AI details

  // Chat widget fade out
  const widgetOpacity = interpolate(frame, [0, 15], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Voice button state
  const isCalling = frame >= 45;
  const buttonPulse = isCalling
    ? interpolate(Math.sin((frame - 45) * 0.2), [-1, 1], [1, 1.05])
    : 1;
  const dotPulse = isCalling
    ? interpolate(Math.sin((frame - 45) * 0.15), [-1, 1], [0.3, 1])
    : 1;

  // Soundwave animation
  const soundwaveOp = interpolate(frame, [50, 70], [0, 1], {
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

          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -48%)",
              zIndex: 20,
              opacity: widgetOpacity,
              background: "white",
              width: 440,
              height: 600,
              borderRadius: 16,
              boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
              border: "1px solid #e5e7eb",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ background: "#1f6f5c", color: "white", padding: "0 20px", height: 70, display: "flex", alignItems: "center", flexShrink: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 17 }}>Addis Ababa Realty Assistant</div>
            </div>
            <div style={{ flex: 1, padding: 16 }} />
          </div>

          {/* Voice button on the page (bottom right) */}
          <div
            style={{
              position: "absolute",
              bottom: 40,
              right: 100,
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "18px 24px",
              borderRadius: 30,
              background: isCalling ? "#dc2626" : "#1f6f5c",
              color: "#ffffff",
              fontSize: 15,
              fontWeight: 600,
              fontFamily: "Inter, sans-serif",
              boxShadow: isCalling ? "0 8px 24px rgba(220,38,38,0.4)" : "0 4px 14px rgba(0,0,0,0.15)",
              transform: `scale(${buttonPulse})`,
              transition: "background 0.2s ease",
              zIndex: 25,
            }}
          >
            {isCalling ? (
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "white", opacity: dotPulse, marginRight: 4 }} />
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z" />
              </svg>
            )}
            {isCalling ? "End call" : "Talk to an agent"}
          </div>

          {/* Soundwave effect when calling */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              opacity: soundwaveOp,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {Array.from({ length: 7 }, (_, i) => {
              const height = interpolate(
                Math.sin((frame * 0.2) + i * 0.5),
                [-1, 1],
                [20, 100 + (i % 3) * 40]
              );
              return (
                <div
                  key={i}
                  style={{
                    width: 12,
                    height: isCalling ? height : 0,
                    background: "rgba(144,212,185,0.8)",
                    borderRadius: 6,
                    transition: "height 0.1s",
                  }}
                />
              );
            })}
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
          icon="🎙️"
          title="Voice Calling"
          description="Prefer to talk? The same AI agent can speak with you, understand context, and perform the same searches and bookings via voice."
          appearFrame={50}
          tools={[
            {
              name: "Vapi Platform",
              color: "#6366F1",
              icon: <VapiIcon size={20} />,
            },
            {
              name: "ElevenLabs Voice",
              color: "#ffffff",
              icon: <ElevenLabsIcon size={20} />,
            },
          ]}
        />
      </div>

      {/* Cursor clicks the voice button */}
      <Cursor
        fromX={800}
        fromY={500}
        x={1020} // Position of voice button
        y={980}
        moveStartFrame={15}
        moveDuration={20}
        clickFrame={40}
        visible={frame < 65}
      />
    </AbsoluteFill>
  );
};
