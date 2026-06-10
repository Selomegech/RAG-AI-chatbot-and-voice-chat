import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface TypewriterTextProps {
  text: string;
  startFrame: number;
  /** Characters per frame */
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  startFrame,
  speed = 1.5,
  className = "",
  style = {},
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const charsToShow = Math.min(Math.floor(elapsed * speed), text.length);
  const displayText = text.slice(0, charsToShow);
  const showCursor = charsToShow < text.length && elapsed > 0;

  return (
    <span className={className} style={style}>
      {displayText}
      {showCursor && (
        <span
          style={{
            display: "inline-block",
            width: 2,
            height: "1em",
            background: "currentColor",
            marginLeft: 1,
            verticalAlign: "text-bottom",
            opacity: Math.sin(elapsed * 0.3) > 0 ? 1 : 0,
          }}
        />
      )}
    </span>
  );
};
