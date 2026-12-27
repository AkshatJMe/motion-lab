import React from "react";
import { interpolate, Easing } from "remotion";

interface SubtitleAndAccentsProps {
  frame: number;
  fontFamily: string;
}

export const SubtitleAndAccents: React.FC<SubtitleAndAccentsProps> = ({
  frame,
  fontFamily,
}) => {
  // Frames 66-98: Subtitle reveal with subtle tracking animation
  const subtitleOpacity = interpolate(frame, [66, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleTracking = interpolate(frame, [66, 94], [0.48, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const subtitleY = interpolate(frame, [66, 86], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Minimal geometric lines & shapes (frames 70-96)
  const lineWidth = interpolate(frame, [70, 92], [0, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const bracketOpacity = interpolate(frame, [74, 90], [0, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Restrained movement in orange accent elements during hold (frames 99-131)
  const accentDrift = interpolate(frame, [99, 131], [0, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Outro fade (frames 132-142)
  const outroOpacity = interpolate(frame, [132, 140], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: 52,
        opacity: outroOpacity,
      }}
    >
      {/* Minimal geometric divider */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          marginBottom: 36,
          opacity: bracketOpacity,
        }}
      >
        <div
          style={{
            width: lineWidth,
            height: 2,
            backgroundColor: "#FF5500",
            transform: `translateX(${-accentDrift}px)`,
          }}
        />
        <div
          style={{
            width: 8,
            height: 8,
            backgroundColor: "#FF5500",
            transform: "rotate(45deg)",
          }}
        />
        <div
          style={{
            width: lineWidth,
            height: 2,
            backgroundColor: "#FF5500",
            transform: `translateX(${accentDrift}px)`,
          }}
        />
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontFamily,
          fontSize: 42,
          fontWeight: 600,
          color: "#E5E5E5",
          letterSpacing: `${subtitleTracking}em`,
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          textTransform: "uppercase",
          userSelect: "none",
        }}
      >
        THINK. CREATE. EXPLORE.
      </div>
    </div>
  );
};
