import React from "react";
import { interpolate } from "remotion";
import { AnimatedNumber } from "./AnimatedNumber";

interface CountryLabelProps {
  name: string;
  shortName?: string;
  value: number;
  width: number;
  height: number;
  textColor: "#FFFFFF" | "#111111";
  frame: number;
  labelStartFrame: number;
  fontFamily: string;
  unit?: string;
}

export const CountryLabel: React.FC<CountryLabelProps> = ({
  name,
  shortName,
  value,
  width,
  height,
  textColor,
  frame,
  labelStartFrame,
  fontFamily,
  unit = "",
}) => {
  const opacity = interpolate(
    frame,
    [labelStartFrame, labelStartFrame + 8],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Adaptive typography based on tile dimensions at 4K
  const minDim = Math.min(width, height);
  const area = width * height;

  let nameSize = 24;
  let valueSize = 22;
  let padding = 14;
  let displayName = name;

  if (area > 600000 && minDim > 450) {
    // Large rectangles
    nameSize = 104;
    valueSize = 88;
    padding = 44;
  } else if (area > 180000 && minDim > 260) {
    // Medium rectangles
    nameSize = 74;
    valueSize = 62;
    padding = 32;
  } else if (area > 90000 && minDim > 180) {
    // Small rectangles
    nameSize = 54;
    valueSize = 46;
    padding = 24;
  } else {
    // Very small rectangles
    nameSize = Math.max(36, Math.min(48, Math.floor(minDim * 0.2)));
    valueSize = Math.max(30, Math.min(42, Math.floor(minDim * 0.17)));
    padding = 18;
  }

  // Use abbreviated name only if full name would overflow narrow/small tiles
  if (shortName && (width < 320 || (name.length > 18 && width < 440))) {
    displayName = shortName;
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        fontFamily,
        color: textColor,
        opacity,
        overflow: "hidden",
        boxSizing: "border-box",
        userSelect: "none",
      }}
    >
      <div
        style={{
          fontSize: nameSize,
          fontWeight: 700,
          lineHeight: 1.15,
          letterSpacing: "-0.01em",
          maxWidth: "100%",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: width > 280 ? "normal" : "nowrap",
        }}
      >
        {displayName}
      </div>
      <div
        style={{
          fontSize: valueSize,
          fontWeight: 800,
          lineHeight: 1.2,
          marginTop: Math.max(4, Math.floor(padding * 0.25)),
          fontVariantNumeric: "tabular-nums",
          opacity: 0.94,
        }}
      >
        <AnimatedNumber
          value={value}
          frame={frame}
          startFrame={labelStartFrame}
          durationFrames={14}
          unit={unit}
        />
      </div>
    </div>
  );
};
