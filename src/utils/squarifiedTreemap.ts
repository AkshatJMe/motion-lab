export interface TreemapInputItem {
  name: string;
  value: number;
  shortName?: string;
}

export interface TreemapRect {
  name: string;
  shortName?: string;
  value: number;
  x: number;
  y: number;
  width: number;
  height: number;
  rank: number;
}

interface ContainerRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Computes the worst aspect ratio of a row of items laid out along `sideLength`.
 */
function worstAspectRatio(
  rowAreas: number[],
  sideLength: number
): number {
  if (rowAreas.length === 0 || sideLength <= 0) return Infinity;
  const sum = rowAreas.reduce((acc, a) => acc + a, 0);
  const maxArea = Math.max(...rowAreas);
  const minArea = Math.min(...rowAreas);
  const s2 = sideLength * sideLength;
  return Math.max((s2 * maxArea) / (sum * sum), (sum * sum) / (s2 * minArea));
}

/**
 * Squarified Treemap layout (Bruls, Huizing, van Wijk).
 * - Preserves exact proportional area for each datum.
 * - Avoids overlaps and gaps; applies consistent `gutter` between tiles.
 */
export function computeSquarifiedTreemap(
  items: TreemapInputItem[],
  bounds: ContainerRect,
  gutter = 3
): TreemapRect[] {
  const sorted = items
    .map((item, idx) => ({ ...item, rank: idx }))
    .sort((a, b) => b.value - a.value);

  const totalValue = sorted.reduce((sum, item) => sum + item.value, 0);
  if (totalValue <= 0 || sorted.length === 0) return [];

  const totalArea = bounds.width * bounds.height;
  const scaled = sorted.map((item) => ({
    ...item,
    area: (item.value / totalValue) * totalArea,
  }));

  const rawRects: TreemapRect[] = [];
  let remaining = [...scaled];
  let rect: ContainerRect = { ...bounds };

  const layoutRow = (
    row: typeof scaled,
    container: ContainerRect
  ): ContainerRect => {
    const rowArea = row.reduce((s, r) => s + r.area, 0);
    const horizontal = container.width >= container.height;

    if (horizontal) {
      // Lay out vertically along the left edge of `container`
      const rowWidth = container.height > 0 ? rowArea / container.height : 0;
      let curY = container.y;
      for (const item of row) {
        const itemHeight = rowWidth > 0 ? item.area / rowWidth : 0;
        rawRects.push({
          name: item.name,
          shortName: item.shortName,
          value: item.value,
          x: container.x,
          y: curY,
          width: rowWidth,
          height: itemHeight,
          rank: item.rank,
        });
        curY += itemHeight;
      }
      return {
        x: container.x + rowWidth,
        y: container.y,
        width: Math.max(0, container.width - rowWidth),
        height: container.height,
      };
    } else {
      // Lay out horizontally along the top edge of `container`
      const rowHeight = container.width > 0 ? rowArea / container.width : 0;
      let curX = container.x;
      for (const item of row) {
        const itemWidth = rowHeight > 0 ? item.area / rowHeight : 0;
        rawRects.push({
          name: item.name,
          shortName: item.shortName,
          value: item.value,
          x: curX,
          y: container.y,
          width: itemWidth,
          height: rowHeight,
          rank: item.rank,
        });
        curX += itemWidth;
      }
      return {
        x: container.x,
        y: container.y + rowHeight,
        width: container.width,
        height: Math.max(0, container.height - rowHeight),
      };
    }
  };

  while (remaining.length > 0) {
    const sideLength = Math.min(rect.width, rect.height);
    const row: typeof scaled = [remaining[0]];
    let idx = 1;

    while (idx < remaining.length) {
      const candidate = [...row, remaining[idx]];
      const currentWorst = worstAspectRatio(
        row.map((r) => r.area),
        sideLength
      );
      const nextWorst = worstAspectRatio(
        candidate.map((r) => r.area),
        sideLength
      );
      if (nextWorst <= currentWorst) {
        row.push(remaining[idx]);
        idx++;
      } else {
        break;
      }
    }

    rect = layoutRow(row, rect);
    remaining = remaining.slice(idx);
  }

  // Apply uniform visual gutter inset
  const halfGutter = gutter / 2;
  return rawRects.map((r) => ({
    ...r,
    x: r.x + halfGutter,
    y: r.y + halfGutter,
    width: Math.max(0, r.width - gutter),
    height: Math.max(0, r.height - gutter),
  }));
}
