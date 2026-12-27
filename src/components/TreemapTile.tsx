import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { TreemapRect } from "../utils/squarifiedTreemap";
import { countryColors } from "../data/countryColors";
import { CountryLabel } from "./CountryLabel";

interface TreemapTileProps {
  rect: TreemapRect;
  frame: number;
  fontFamily: string;
  unit?: string;
}

export const TreemapTile: React.FC<TreemapTileProps> = ({
  rect,
  frame,
  fontFamily,
  unit = "",
}) => {
  const { fps } = useVideoConfig();

  // Sequential reveal: 1s (frame 30) to 4s (frame 120), 10 countries * 8 frames stagger
  const startFrame = 30 + rect.rank * 8;
  const labelStartFrame = startFrame + 3;

  const entranceSpring = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 18,
      stiffness: 160,
      mass: 0.8,
    },
  });

  const opacity = interpolate(frame, [startFrame, startFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(entranceSpring, [0, 1], [0.92, 1]);

  // Directional clipping reveal (bottom-to-top wipe)
  const clipBottom = interpolate(entranceSpring, [0, 1], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bgColor = countryColors[rect.name] ?? "#334155";
  const textColor = "#FFFFFF" as const;
  const isIndia = rect.name === "India";

  // India highlight: crisp inner border + subtle glow after reveal (frames 125-1650)
  const indiaHighlight = isIndia
    ? interpolate(frame, [125, 145, 1650, 1680], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Subtle emphasis on top 3 countries or India during hold (frames 120-1650) without changing size/position
  const isTop3 = rect.rank < 3;
  const holdEmphasis =
    (isTop3 || isIndia) && frame >= 120 && frame <= 1650
      ? interpolate(
          Math.sin(((frame - 120) / 180) * Math.PI * 2),
          [-1, 1],
          [1, isIndia ? 1.08 : 1.04]
        )
      : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: rect.x,
        top: rect.y,
        width: rect.width,
        height: rect.height,
        backgroundColor: bgColor,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        clipPath: `inset(0 0 ${clipBottom}% 0)`,
        filter: holdEmphasis !== 1 ? `brightness(${holdEmphasis})` : undefined,
        boxShadow:
          indiaHighlight > 0
            ? `inset 0 0 0 6px rgba(255, 255, 255, ${0.95 * indiaHighlight}), 0 0 36px rgba(255, 255, 255, ${0.35 * indiaHighlight})`
            : undefined,
        zIndex: isIndia ? 2 : 1,
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <CountryLabel
        name={rect.name}
        shortName={rect.shortName}
        value={rect.value}
        width={rect.width}
        height={rect.height}
        textColor={textColor}
        frame={frame}
        labelStartFrame={labelStartFrame}
        fontFamily={fontFamily}
        unit={unit}
      />
    </div>
  );
};
