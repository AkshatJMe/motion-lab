import React from "react";
import { interpolate, Easing } from "remotion";

interface CenterLineProps {
  frame: number;
}

export const CenterLine: React.FC<CenterLineProps> = ({ frame }) => {
  // Frames 0-14: Draw thin orange horizontal line rapidly across the centre
  const drawProgress = interpolate(frame, [2, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });

  // Fade out the initial center line as letters arrive (frames 14-22)
  const initialOpacity = interpolate(frame, [14, 22], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle flash at frames 9-14
  const flashOpacity = interpolate(frame, [8, 11, 15], [0, 0.22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Outro sweep (frames 134-147)
  const outroSweepX = interpolate(frame, [134, 146], [-100, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const outroOpacity = interpolate(frame, [133, 136, 144, 148], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      {/* Subtle flash */}
      {flashOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 50%, rgba(255, 85, 0, 0.35) 0%, rgba(255, 255, 255, 0.12) 30%, transparent 70%)",
            opacity: flashOpacity,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Initial center line */}
      {initialOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: `${drawProgress * 2200}px`,
            height: 4,
            backgroundColor: "#FF5500",
            transform: "translate(-50%, -50%)",
            opacity: initialOpacity,
            boxShadow: "0 0 24px rgba(255, 85, 0, 0.7)",
          }}
        />
      )}

      {/* Outro sweep line */}
      {outroOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 2600,
            height: 5,
            backgroundColor: "#FF5500",
            transform: `translate(calc(-50% + ${outroSweepX}%), -50%)`,
            opacity: outroOpacity,
            boxShadow: "0 0 30px rgba(255, 85, 0, 0.8)",
          }}
        />
      )}
    </>
  );
};
