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
import { GoogleSheetsIcon, SupabaseIcon } from "../components/ToolIcons";

export const DataSync: React.FC = () => {
  const frame = useCurrentFrame();

  // Animations
  const sheetOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const sheetY = interpolate(frame, [10, 30], [40, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const dbOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const dbY = interpolate(frame, [30, 50], [40, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // New row highlight animation
  const rowHighlight = interpolate(frame, [50, 70], [0, 1], {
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
      {/* Left side — Data UI */}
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
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
          }}
        >
          {/* Blurred Website Background */}
          <Img
            src={staticFile("hero.png")}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.3) blur(6px)",
              zIndex: 0,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.4))",
              zIndex: 0,
            }}
          />

          {/* Google Sheets Card */}
          <div
            style={{
              opacity: sheetOpacity,
              transform: `translateY(${sheetY}px)`,
              width: 600,
              background: "#ffffff",
              borderRadius: 12,
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              overflow: "hidden",
              fontFamily: "Inter, sans-serif",
              zIndex: 10,
            }}
          >
            <div style={{ background: "#f8f9fa", padding: "12px 20px", borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "center", gap: 10 }}>
              <GoogleSheetsIcon size={20} />
              <div style={{ fontWeight: 600, color: "#1f2937", fontSize: 15 }}>Lead Tracking Sheet</div>
            </div>
            <div style={{ padding: 1 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, textAlign: "left" }}>
                <thead>
                  <tr style={{ background: "#f3f4f6", color: "#6b7280" }}>
                    <th style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Name</th>
                    <th style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Phone</th>
                    <th style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Action</th>
                    <th style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb", fontWeight: 600 }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: "12px 16px", borderBottom: "1px solid #f3f4f6", color: "#374151" }}>John Doe</td>
                    <td style={{ padding: "12px 16px", borderBottom: "1px solid #f3f4f6", color: "#374151" }}>+251922...</td>
                    <td style={{ padding: "12px 16px", borderBottom: "1px solid #f3f4f6", color: "#374151" }}>Inquiry</td>
                    <td style={{ padding: "12px 16px", borderBottom: "1px solid #f3f4f6", color: "#9ca3af" }}>Oct 12</td>
                  </tr>
                  <tr style={{ background: `rgba(15, 157, 88, ${rowHighlight * 0.1})` }}>
                    <td style={{ padding: "12px 16px", color: "#111827", fontWeight: 500 }}>
                      <span style={{ opacity: rowHighlight }}>Sarah</span>
                    </td>
                    <td style={{ padding: "12px 16px", color: "#111827" }}>
                      <span style={{ opacity: rowHighlight }}>+251911223344</span>
                    </td>
                    <td style={{ padding: "12px 16px", color: "#0F9D58", fontWeight: 600 }}>
                      <span style={{ opacity: rowHighlight }}>Viewing Booked</span>
                    </td>
                    <td style={{ padding: "12px 16px", color: "#6b7280" }}>
                      <span style={{ opacity: rowHighlight }}>Just now</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Supabase Database Card */}
          <div
            style={{
              opacity: dbOpacity,
              transform: `translateY(${dbY}px)`,
              width: 600,
              background: "#1c1c1c",
              borderRadius: 12,
              boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
              overflow: "hidden",
              fontFamily: "Inter, sans-serif",
              zIndex: 10,
              border: "1px solid #333",
            }}
          >
            <div style={{ background: "#2a2a2a", padding: "12px 20px", borderBottom: "1px solid #333", display: "flex", alignItems: "center", gap: 10 }}>
              <SupabaseIcon size={20} />
              <div style={{ fontWeight: 600, color: "#e5e5e5", fontSize: 15 }}>Supabase DB — users table</div>
            </div>
            <div style={{ padding: 20, fontFamily: "monospace", fontSize: 13, color: "#a3a3a3", lineHeight: 1.6 }}>
              <div style={{ color: "#3ECF8E" }}>INSERT INTO public.users</div>
              <div>(name, phone, status, created_at)</div>
              <div style={{ color: "#3ECF8E", marginTop: 8 }}>VALUES</div>
              <div style={{ opacity: rowHighlight }}>
                <span style={{ color: "#eab308" }}>'Sarah'</span>, 
                <span style={{ color: "#eab308" }}>'+251911223344'</span>, 
                <span style={{ color: "#eab308" }}>'booked'</span>, 
                <span style={{ color: "#60a5fa" }}>NOW()</span>
              </div>
              <div style={{ color: "#3ECF8E", marginTop: 8, opacity: rowHighlight }}>RETURNING *;</div>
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
          icon="📊"
          title="Automated Data Entry"
          description="Every interaction, lead, and booking is securely and automatically logged into Google Sheets and your Supabase database in real-time."
          appearFrame={20}
          tools={[
            {
              name: "Google Sheets",
              color: "#0F9D58",
              icon: <GoogleSheetsIcon size={20} />,
            },
            {
              name: "Supabase",
              color: "#3ECF8E",
              icon: <SupabaseIcon size={20} />,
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
          opacity: interpolate(frame, [40, 60], [0, 0.8], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }),
          pointerEvents: "none",
          zIndex: 50,
        }}
        viewBox="0 0 1920 60"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="full-arrow-data" x1="1240" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3ECF8E" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#0F9D58" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0F9D58" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        <line
          x1={1240}
          y1={30}
          x2={1240 - interpolate(frame, [40, 90], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp", easing: Easing.out(Easing.cubic) }) * 440}
          y2={30}
          stroke="url(#full-arrow-data)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        
        {frame > 85 && (
          <circle 
            cx={800} 
            cy={30} 
            r={7} 
            fill="#0F9D58" 
            opacity={0.9} 
            filter="drop-shadow(0 0 4px #0F9D58)" 
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};
