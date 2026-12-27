import React, { useMemo } from "react";
import { CountryDatum } from "../data/countries";
import { computeSquarifiedTreemap } from "../utils/squarifiedTreemap";
import { TreemapTile } from "./TreemapTile";

interface TreemapProps {
  data: CountryDatum[];
  width: number;
  height: number;
  frame: number;
  fontFamily: string;
  gutter?: number;
  unit?: string;
}

export const Treemap: React.FC<TreemapProps> = ({
  data,
  width,
  height,
  frame,
  fontFamily,
  gutter = 4,
  unit = "",
}) => {
  const rects = useMemo(
    () =>
      computeSquarifiedTreemap(
        data,
        { x: 0, y: 0, width, height },
        gutter
      ),
    [data, width, height, gutter]
  );

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
      }}
    >
      {rects.map((rect) => (
        <TreemapTile
          key={rect.name}
          rect={rect}
          frame={frame}
          fontFamily={fontFamily}
          unit={unit}
        />
      ))}
    </div>
  );
};
