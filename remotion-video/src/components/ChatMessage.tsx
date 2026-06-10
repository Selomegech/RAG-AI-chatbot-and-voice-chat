import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface ChatMessageProps {
  role: "user" | "bot";
  text: string;
  appearFrame: number;
  /** If true, show typing dots before message */
  showTypingFirst?: boolean;
  typingDuration?: number;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  role,
  text,
  appearFrame,
  showTypingFirst = false,
  typingDuration = 20,
}) => {
  const frame = useCurrentFrame();

  // When does the actual message appear?
  const messageStart = showTypingFirst
    ? appearFrame + typingDuration
    : appearFrame;

  // Before appear frame, don't render at all
  if (frame < appearFrame) return null;

  // Show typing indicator?
  const showTyping =
    showTypingFirst && frame >= appearFrame && frame < messageStart;

  const messageOpacity = interpolate(
    frame,
    [messageStart, messageStart + 6],
    [0, 1],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );

  const messageTranslate = interpolate(
    frame,
    [messageStart, messageStart + 8],
    [12, 0],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );

  const isUser = role === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: 8,
      }}
    >
      {showTyping ? (
        <div
          style={{
            background: "#f3f4f6",
            borderRadius: "14px",
            borderBottomLeftRadius: 4,
            padding: "10px 14px",
            display: "flex",
            gap: 4,
          }}
        >
          {[0, 1, 2].map((i) => {
            const dotOpacity = interpolate(
              ((frame - appearFrame) * 0.15 + i * 0.8) % 2,
              [0, 0.5, 1, 1.5, 2],
              [0.3, 1, 0.3, 0.3, 0.3]
            );
            return (
              <div
                key={i}
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#6b7280",
                  opacity: dotOpacity,
                }}
              />
            );
          })}
        </div>
      ) : (
        <div
          style={{
            maxWidth: "82%",
            padding: "12px 16px",
            borderRadius: 16,
            fontSize: 16,
            lineHeight: 1.5,
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            opacity: messageOpacity,
            transform: `translateY(${messageTranslate}px)`,
            ...(isUser
              ? {
                  background: "#1f6f5c",
                  color: "#ffffff",
                  borderBottomRightRadius: 4,
                }
              : {
                  background: "#f3f4f6",
                  color: "#1a1a1a",
                  borderBottomLeftRadius: 4,
                }),
          }}
        >
          {text}
        </div>
      )}
    </div>
  );
};
