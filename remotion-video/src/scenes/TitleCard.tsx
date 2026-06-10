import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

export const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();

  // Background gradient pulse
  const bgShift = interpolate(frame, [0, 90], [0, 8], {
    extrapolateRight: "clamp",
  });

  // Main title animation
  const titleOpacity = interpolate(frame, [8, 28], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const titleScale = interpolate(frame, [8, 28], [0.88, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const titleY = interpolate(frame, [8, 28], [20, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Subtitle animation (delayed)
  const subOpacity = interpolate(frame, [30, 48], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const subY = interpolate(frame, [30, 48], [16, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Decorative line
  const lineWidth = interpolate(frame, [20, 45], [0, 120], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Tagline at bottom
  const tagOpacity = interpolate(frame, [50, 65], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  // Floating particles
  const particles = Array.from({ length: 20 }, (_, i) => {
    const x = ((i * 137) % 100);
    const baseY = ((i * 73 + 20) % 100);
    const speed = 0.15 + (i % 5) * 0.08;
    const y = baseY - frame * speed;
    const size = 2 + (i % 4);
    const particleOpacity = interpolate(
      frame,
      [10 + i * 2, 25 + i * 2],
      [0, 0.15 + (i % 3) * 0.1],
      { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
    );
    return { x, y: y % 110, size, opacity: particleOpacity };
  });

  // Glow effect
  const glowOpacity = interpolate(
    Math.sin(frame * 0.06),
    [-1, 1],
    [0.15, 0.35]
  );

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${135 + bgShift}deg, #001a12 0%, #003828 30%, #004d3a 60%, #1f6f5c 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Floating particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: "#90d4b9",
            opacity: p.opacity,
          }}
        />
      ))}

      {/* Center glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(144,212,185,0.2) 0%, transparent 70%)",
          opacity: glowOpacity,
        }}
      />

      {/* Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          zIndex: 10,
        }}
      >
        {/* Logo icon */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            marginBottom: 8,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #1f6f5c, #90d4b9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 32px rgba(31,111,92,0.4)",
            }}
          >
            <svg
              width="36"
              height="36"
              fill="white"
              viewBox="0 0 24 24"
            >
              <path d="M21 11.5c0 4.694-4.03 8.5-9 8.5a9.7 9.7 0 0 1-3.5-.65L3 21l1.7-4.55A8.2 8.2 0 0 1 3 11.5C3 6.806 7.03 3 12 3s9 3.806 9 8.5z" />
            </svg>
          </div>
        </div>

        {/* Main title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `scale(${titleScale}) translateY(${titleY}px)`,
            fontSize: 64,
            fontWeight: 800,
            fontFamily: "Montserrat, sans-serif",
            color: "#ffffff",
            textAlign: "center",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          Addis Ababa Realty
        </div>

        {/* Decorative line */}
        <div
          style={{
            width: lineWidth,
            height: 3,
            borderRadius: 2,
            background:
              "linear-gradient(90deg, transparent, #90d4b9, transparent)",
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            fontSize: 26,
            fontWeight: 500,
            fontFamily: "Inter, sans-serif",
            color: "rgba(255,255,255,0.85)",
            textAlign: "center",
            letterSpacing: "0.02em",
          }}
        >
          AI-Powered Property Assistant
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: tagOpacity,
            marginTop: 24,
            fontSize: 15,
            fontFamily: "Inter, sans-serif",
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Chat · Voice · Automated Bookings
        </div>
      </div>
    </AbsoluteFill>
  );
};
