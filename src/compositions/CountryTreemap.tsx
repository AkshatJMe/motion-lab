import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import {
  countries,
  CHART_UNIT,
  CountryDatum,
} from "../data/countries";
import { Treemap } from "../components/Treemap";
import { Outro } from "../components/Outro";

const { fontFamily } = loadFont("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export interface CountryTreemapProps {
  unit?: string;
  data?: CountryDatum[];
}

export const CountryTreemap: React.FC<CountryTreemapProps> = ({
  unit = CHART_UNIT,
  data = countries,
}) => {
  const frame = useCurrentFrame();

  // Subtle background brightness shift during hold (4s - 55s)
  const bgGlow = interpolate(
    Math.sin((frame / 300) * Math.PI * 2),
    [-1, 1],
    [0.02, 0.05]
  );

  // 4K layout dimensions (3840 x 2160) - full frame treemap
  const horizontalMargin = 80;
  const verticalMargin = 80;
  const chartWidth = 3840 - horizontalMargin * 2; // 3680px
  const chartHeight = 2160 - verticalMargin * 2; // 2000px

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#121417",
        backgroundImage: `radial-gradient(circle at 50% 45%, rgba(255, 255, 255, ${bgGlow}) 0%, transparent 70%)`,
        paddingLeft: horizontalMargin,
        paddingRight: horizontalMargin,
        paddingTop: verticalMargin,
        paddingBottom: verticalMargin,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        scale: 0.996
      }}
    >
      <Treemap
        data={data}
        width={chartWidth}
        height={chartHeight}
        frame={frame}
        fontFamily={fontFamily}
        gutter={4}
        unit={unit}
      />

      <Outro frame={frame} />
    </AbsoluteFill>
  );
};
