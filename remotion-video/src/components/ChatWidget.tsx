import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ChatMessage } from "./ChatMessage";

interface Message {
  role: "user" | "bot";
  text: string;
  appearFrame: number;
  showTypingFirst?: boolean;
  typingDuration?: number;
}

interface ChatWidgetProps {
  messages: Message[];
  /** Frame at which the widget opens (slides up) */
  openFrame: number;
  /** Whether the widget is visible */
  visible?: boolean;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({
  messages,
  openFrame,
  visible = true,
}) => {
  const frame = useCurrentFrame();

  if (!visible) return null;

  const widgetOpacity = interpolate(
    frame,
    [openFrame, openFrame + 10],
    [0, 1],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );

  const widgetSlide = interpolate(
    frame,
    [openFrame, openFrame + 12],
    [40, 0],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );

  if (frame < openFrame) return null;

  return (
    <div
      style={{
        width: 440,
        height: 600,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
        border: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
        background: "#ffffff",
        opacity: widgetOpacity,
        transform: `translateY(${widgetSlide}px)`,
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Header */}
      <div
        style={{
          height: 70,
          background: "#1f6f5c",
          color: "#ffffff",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ fontWeight: 600, fontSize: 17 }}>
            Addis Ababa Realty Assistant
          </div>
          <div style={{ fontSize: 13, opacity: 0.85, marginTop: 2 }}>
            Online · usually replies instantly
          </div>
        </div>
        <div style={{ fontSize: 22, opacity: 0.8 }}>×</div>
      </div>

      {/* Messages area */}
      <div
        style={{
          flex: 1,
          padding: 16,
          overflowY: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        {messages.map((msg, i) => (
          <ChatMessage
            key={i}
            role={msg.role}
            text={msg.text}
            appearFrame={msg.appearFrame}
            showTypingFirst={msg.showTypingFirst}
            typingDuration={msg.typingDuration}
          />
        ))}
      </div>

      {/* Input area */}
      <div
        style={{
          borderTop: "1px solid #e5e7eb",
          padding: 16,
          display: "flex",
          gap: 8,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            flex: 1,
            border: "1px solid #e5e7eb",
            borderRadius: 20,
            padding: "12px 16px",
            fontSize: 15,
            color: "#9ca3af",
          }}
        >
          Type a message…
        </div>
        <div
          style={{
            background: "#1f6f5c",
            color: "#ffffff",
            borderRadius: 20,
            padding: "0 18px",
            fontWeight: 600,
            fontSize: 15,
            display: "flex",
            alignItems: "center",
          }}
        >
          Send
        </div>
      </div>
    </div>
  );
};
