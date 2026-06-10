import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface CursorProps {
  /** Target X position */
  x: number;
  /** Target Y position */
  y: number;
  /** Frame at which cursor starts moving */
  moveStartFrame: number;
  /** Duration of the move in frames */
  moveDuration?: number;
  /** Starting X */
  fromX?: number;
  /** Starting Y */
  fromY?: number;
  /** Frame at which cursor clicks (shows click animation) */
  clickFrame?: number;
  /** Whether the cursor is visible */
  visible?: boolean;
}

export const Cursor: React.FC<CursorProps> = ({
  x,
  y,
  moveStartFrame,
  moveDuration = 20,
  fromX = 960,
  fromY = 540,
  clickFrame,
  visible = true,
}) => {
  const frame = useCurrentFrame();

  if (!visible || frame < moveStartFrame) return null;

  const currentX = interpolate(
    frame,
    [moveStartFrame, moveStartFrame + moveDuration],
    [fromX, x],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );

  const currentY = interpolate(
    frame,
    [moveStartFrame, moveStartFrame + moveDuration],
    [fromY, y],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );

  // Click ripple effect
  const showClick =
    clickFrame !== undefined &&
    frame >= clickFrame &&
    frame < clickFrame + 15;

  const clickScale = showClick
    ? interpolate(frame, [clickFrame, clickFrame + 15], [0, 2.5], {
        extrapolateRight: "clamp",
      })
    : 0;

  const clickOpacity = showClick
    ? interpolate(frame, [clickFrame, clickFrame + 15], [0.5, 0], {
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: currentX,
        top: currentY,
        zIndex: 1000,
        pointerEvents: "none",
      }}
    >
      {/* Click ripple */}
      {showClick && (
        <div
          style={{
            position: "absolute",
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "rgba(31,111,92,0.4)",
            transform: `translate(-50%, -50%) scale(${clickScale})`,
            opacity: clickOpacity,
          }}
        />
      )}

      {/* Cursor arrow */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        style={{
          filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.3))",
        }}
      >
        <path
          d="M5 3l14 9-7 1.5L9 21z"
          fill="#ffffff"
          stroke="#000000"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};
