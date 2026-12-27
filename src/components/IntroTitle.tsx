import React from "react";
import { interpolate, Easing } from "remotion";

interface IntroTitleProps {
  title: string;
  frame: number;
  fontFamily: string;
}

export const IntroTitle: React.FC<IntroTitleProps> = ({
  title,
  frame,
  fontFamily,
}) => {
  // 0 to 1 second (frames 0-24): subtle opacity & upward movement
  const opacity = interpolate(frame, [4, 24], [0, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const translateY = interpolate(frame, [4, 24], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        fontFamily,
        fontSize: 44,
        fontWeight: 700,
        letterSpacing: "0.14em",
        color: "#E2E8F0",
        textTransform: "uppercase",
        opacity,
        transform: `translateY(${translateY}px)`,
        userSelect: "none",
      }}
    >
      {title}
    </div>
  );
};
