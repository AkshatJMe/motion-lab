import React from "react";
import { AbsoluteFill, interpolate, Easing } from "remotion";

interface OutroProps {
  frame: number;
}

export const Outro: React.FC<OutroProps> = ({ frame }) => {
  // 55s to 60s (frames 1650-1800): smooth fade to black
  const blackOpacity = interpolate(frame, [1650, 1790], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  if (blackOpacity <= 0) return null;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        opacity: blackOpacity,
        pointerEvents: "none",
      }}
    />
  );
};
