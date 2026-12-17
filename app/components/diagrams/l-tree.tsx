import React from "react";
import { EDGE, Figure, Node, TEXT_MUTED } from "./shared";

// An L-tree: an unbalanced binary tree that compresses a list of values to one.
// Values are hashed in pairs, level by level. When a level has an odd number
// of values, the last one moves up to the next level unchanged, drawn with a
// dashed line. The single value at the top is the result.

type LTreeProps = {
  // Number of values at the bottom, such as chain ends. 2 to 9.
  count: number;
  // Label under the bottom row and above the top node.
  bottomLabel?: string;
  topLabel?: string;
  caption?: string;
};

const SPACING = 52;
const R = 13;
const LEVEL_GAP = 52;
const PAD = 22;
const LABEL_W = 0;

type Pos = { x: number; carried: boolean; from: number[] };

export function LTree({
  count,
  bottomLabel = "chain ends",
  topLabel = "leaf",
  caption,
}: LTreeProps) {
  if (count < 2 || count > 9) throw new Error("LTree: count must be 2 to 9");

  // Build the levels from the bottom up, recording where each node came from.
  const levels: Pos[][] = [];
  levels.push(
    Array.from({ length: count }, (_, i) => ({
      x: PAD + LABEL_W + SPACING / 2 + i * SPACING,
      carried: false,
      from: [],
    })),
  );
  while (levels[levels.length - 1].length > 1) {
    const below = levels[levels.length - 1];
    const next: Pos[] = [];
    for (let i = 0; i + 1 < below.length; i += 2) {
      next.push({ x: (below[i].x + below[i + 1].x) / 2, carried: false, from: [i, i + 1] });
    }
    if (below.length % 2 === 1) {
      const last = below.length - 1;
      next.push({ x: below[last].x, carried: true, from: [last] });
    }
    levels.push(next);
  }

  const top = levels.length - 1;
  const topY = PAD + 20 + R;
  const y = (level: number) => topY + (top - level) * LEVEL_GAP;

  const edges: React.ReactNode[] = [];
  const nodes: React.ReactNode[] = [];
  levels.forEach((row, level) => {
    row.forEach((p, i) => {
      if (level > 0) {
        for (const c of p.from) {
          const child = levels[level - 1][c];
          edges.push(
            <line
              key={`e-${level}-${i}-${c}`}
              x1={child.x}
              y1={y(level - 1) - R}
              x2={p.x}
              y2={y(level) + R}
              stroke={EDGE}
              strokeWidth={1.25}
              strokeDasharray={p.carried ? "4 3" : undefined}
            />,
          );
        }
      }
      nodes.push(
        <Node key={`n-${level}-${i}`} x={p.x} y={y(level)} r={R} role="default" />,
      );
    });
  });

  const width = PAD * 2 + LABEL_W + count * SPACING;
  const bottomY = y(0) + R + 18;
  const height = bottomY + 10 + PAD;

  return (
    <Figure width={width} height={height} caption={caption} ariaLabel="L-tree diagram">
      <text
        x={levels[top][0].x}
        y={y(top) - R - 9}
        fontSize={12}
        fontFamily="var(--font-mono)"
        fill={TEXT_MUTED}
        textAnchor="middle"
      >
        {topLabel}
      </text>
      {edges}
      {nodes}
      <text
        x={width / 2}
        y={bottomY}
        fontSize={12}
        fontFamily="var(--font-mono)"
        fill={TEXT_MUTED}
        textAnchor="middle"
      >
        {bottomLabel}
      </text>
    </Figure>
  );
}
