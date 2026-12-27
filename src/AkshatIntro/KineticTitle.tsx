import React from "react";
import { interpolate, spring, useVideoConfig, Easing } from "remotion";

const LETTERS = [
  { char: "A", startFrame: 15, fromX: 0, fromY: -260 },
  { char: "K", startFrame: 18, fromX: -220, fromY: 180 },
  { char: "S", startFrame: 21, fromX: 0, fromY: 260 },
  { char: "H", startFrame: 24, fromX: 220, fromY: -180 },
  { char: "A", startFrame: 27, fromX: -180, fromY: -220 },
  { char: "T", startFrame: 30, fromX: 240, fromY: 160 },
];

interface KineticTitleProps {
  frame: number;
  fontFamily: string;
}

export const KineticTitle: React.FC<KineticTitleProps> = ({
  frame,
  fontFamily,
}) => {
  const { fps } = useVideoConfig();

  // Frames 39-65: Bring all letters together, scale up slightly then settle with spring
  const settleSpring = spring({
    frame: frame - 39,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  // Subtle scale-up pulse then settle
  const scalePulse = interpolate(
    frame,
    [39, 48, 65],
    [1, 1.07, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // Fast orange rectangle sweep behind typography (frames 40-58)
  const sweepProgress = interpolate(frame, [40, 58], [-115, 115], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.exp),
  });
  const sweepOpacity = interpolate(frame, [39, 42, 55, 59], [0, 0.95, 0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Letter spacing tightens from 0.14em to 0.06em during frames 39-55
  const letterSpacing = interpolate(settleSpring, [0, 1], [0.14, 0.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Outro compression (frames 132-144)
  const outroCompressionX = interpolate(frame, [132, 143], [1, 0.86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const outroCompressionY = interpolate(frame, [132, 143], [1, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const outroOpacity = interpolate(frame, [132, 142], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${scalePulse * outroCompressionX}, ${scalePulse * outroCompressionY})`,
        opacity: outroOpacity,
      }}
    >
      {/* Fast orange rectangle sweep behind typography */}
      {sweepOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            width: 1500,
            height: 240,
            backgroundColor: "#FF5500",
            transform: `translateX(${sweepProgress}%) skewX(-12deg)`,
            opacity: sweepOpacity,
            zIndex: 0,
          }}
        />
      )}

      {/* Individual letters */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: `${letterSpacing}em`,
          fontFamily,
          fontSize: 250,
          fontWeight: 900,
          color: "#FFFFFF",
          lineHeight: 1,
          zIndex: 1,
          userSelect: "none",
        }}
      >
        {LETTERS.map((item, idx) => {
          const enterSpring = spring({
            frame: frame - item.startFrame,
            fps,
            config: { damping: 16, stiffness: 180, mass: 0.7 },
          });

          const translateX = interpolate(enterSpring, [0, 1], [item.fromX, 0]);
          const translateY = interpolate(enterSpring, [0, 1], [item.fromY, 0]);
          const opacity = interpolate(
            frame,
            [item.startFrame, item.startFrame + 5],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          return (
            <span
              key={idx}
              style={{
                display: "inline-block",
                transform: `translate(${translateX}px, ${translateY}px)`,
                opacity,
              }}
            >
              {item.char}
            </span>
          );
        })}
      </div>
    </div>
  );
};
