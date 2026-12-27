import React from "react";
import { interpolate, Easing } from "remotion";
import { formatNumber } from "../utils/formatNumber";

interface AnimatedNumberProps {
  value: number;
  frame: number;
  startFrame: number;
  durationFrames?: number;
  unit?: string;
}

export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  frame,
  startFrame,
  durationFrames = 14,
  unit = "",
}) => {
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const current = Math.round(value * progress);
  const formatted = formatNumber(current);

  return (
    <span>
      {formatted}
      {unit ? ` ${unit}` : ""}
    </span>
  );
};
