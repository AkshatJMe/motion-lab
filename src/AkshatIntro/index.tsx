import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { CenterLine } from "./CenterLine";
import { KineticTitle } from "./KineticTitle";
import { SubtitleAndAccents } from "./SubtitleAndAccents";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "900"],
  subsets: ["latin"],
});

export const AkshatIntro: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle camera push-in during hold (frames 99-131)
  const cameraScale = interpolate(frame, [99, 131], [1, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Pure black at start (frame 0) and end (frame 148-149)
  const bgOpacity = interpolate(frame, [0, 4, 145, 149], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Minimal corner framing ticks (frames 72-131)
  const cornerOpacity = interpolate(frame, [72, 88, 132, 140], [0, 0.5, 0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Deep black editorial canvas */}
      <AbsoluteFill
        style={{
          backgroundColor: "#050505",
          opacity: bgOpacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${cameraScale})`,
        }}
      >
        <CenterLine frame={frame} />
        <KineticTitle frame={frame} fontFamily={fontFamily} />
        <SubtitleAndAccents frame={frame} fontFamily={fontFamily} />
      </AbsoluteFill>

      {/* Minimal geometric corner ticks */}
      {cornerOpacity > 0 && (
        <AbsoluteFill style={{ pointerEvents: "none", opacity: cornerOpacity }}>
          <div
            style={{
              position: "absolute",
              top: 120,
              left: 140,
              width: 48,
              height: 48,
              borderTop: "3px solid #FF5500",
              borderLeft: "3px solid #FF5500",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 120,
              right: 140,
              width: 48,
              height: 48,
              borderBottom: "3px solid #FF5500",
              borderRight: "3px solid #FF5500",
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
