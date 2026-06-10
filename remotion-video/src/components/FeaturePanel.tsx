import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface FeaturePanelProps {
  icon: string;
  title: string;
  description: string;
  appearFrame: number;
  tools?: { name: string; color: string; icon: React.ReactNode }[];
}

export const FeaturePanel: React.FC<FeaturePanelProps> = ({
  icon,
  title,
  description,
  appearFrame,
  tools = [],
}) => {
  const frame = useCurrentFrame();

  if (frame < appearFrame) return null;

  const elapsed = frame - appearFrame;

  const panelOpacity = interpolate(elapsed, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const panelSlide = interpolate(elapsed, [0, 14], [30, 0], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(elapsed, [6, 16], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const descOpacity = interpolate(elapsed, [12, 22], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <div
      style={{
        opacity: panelOpacity,
        transform: `translateY(${panelSlide}px)`,
        display: "flex",
        flexDirection: "column",
        gap: 24,
        padding: "40px 48px",
      }}
    >
      {/* Icon + Title */}
      <div style={{ opacity: titleOpacity }}>
        <div style={{ fontSize: 60, marginBottom: 16 }}>{icon}</div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            fontFamily: "Montserrat, sans-serif",
            color: "#ffffff",
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>
      </div>

      {/* Description */}
      <div
        style={{
          fontSize: 22,
          lineHeight: 1.6,
          color: "rgba(255,255,255,0.85)",
          fontFamily: "Inter, sans-serif",
          opacity: descOpacity,
          maxWidth: 500,
        }}
      >
        {description}
      </div>

      {/* Tool icons */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 16 }}>
        {tools.map((tool, i) => {
          const toolOpacity = interpolate(
            elapsed,
            [18 + i * 8, 26 + i * 8],
            [0, 1],
            { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
          );
          const toolScale = interpolate(
            elapsed,
            [18 + i * 8, 26 + i * 8],
            [0.7, 1],
            { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
          );
          return (
            <div
              key={i}
              style={{
                opacity: toolOpacity,
                transform: `scale(${toolScale})`,
                display: "flex",
                alignItems: "center",
                gap: 12,
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(8px)",
                borderRadius: 16,
                padding: "16px 24px",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <div style={{ transform: "scale(1.2)" }}>{tool.icon}</div>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "#ffffff",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {tool.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
