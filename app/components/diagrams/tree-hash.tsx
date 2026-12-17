import React from "react";
import {
  EDGE,
  EDGE_ACTIVE,
  Figure,
  Node,
  Role,
  TEXT,
  TEXT_MUTED,
  legendFor,
} from "./shared";

// Snapshots of the treehash algorithm: the tree as it stands after each listed
// leaf has been added, computing leaves from left to right. Each node is either
// on the stack (blue), already hashed into its parent and discarded (grey), or
// not computed yet (plain outline). Positions follow the course convention:
// height 0 is the leaves, index 0 is the leftmost node of a level.

type TreeHashProps = {
  // Tree height h: 2^h leaves. 2 or 3.
  height: number;
  // Show the tree after each of these leaves has been added, in order.
  steps: number[];
  // Panels per row. Defaults to 2.
  columns?: number;
  legend?: boolean;
  caption?: string;
};

const SPACING = 30;
const R = 9;
const LEVEL_GAP = 34;
const PAD = 18;
const TITLE = 22;
const STACK_LINE = 26;

// Leaves a node covers, written the way the chapter writes them.
function coverLabel(level: number, i: number): string {
  if (level === 0) return `leaf ${i}`;
  const first = i * 2 ** level;
  return `${first}-${first + 2 ** level - 1}`;
}

export function TreeHash({
  height,
  steps,
  columns = 2,
  legend = true,
  caption,
}: TreeHashProps) {
  if (height < 2 || height > 3) {
    throw new Error("TreeHash: height must be 2 or 3");
  }
  const leaves = 2 ** height;
  for (const s of steps) {
    if (s < 0 || s >= leaves) {
      throw new Error(`TreeHash: step ${s} is outside 0..${leaves - 1}`);
    }
  }

  const treeWidth = leaves * SPACING;
  const treeHeight = height * LEVEL_GAP;
  const panelW = treeWidth + PAD * 2;
  const panelH = TITLE + R + treeHeight + R + 14 + STACK_LINE + PAD;
  const cols = Math.min(columns, steps.length);
  const rows = Math.ceil(steps.length / cols);

  const used = new Set<Role>();
  const panels = steps.map((last, p) => {
    const ox = (p % cols) * panelW + PAD;
    const oy = Math.floor(p / cols) * panelH + PAD;
    const x = (level: number, i: number) =>
      ox + SPACING / 2 + (i * 2 ** level + (2 ** level - 1) / 2) * SPACING;
    const y = (level: number) => oy + TITLE + R + (height - level) * LEVEL_GAP;

    // A node is computed once its last leaf has been added. It stays on the
    // stack until its parent is computed, then it is discarded.
    const computed = (level: number, i: number) =>
      (i + 1) * 2 ** level - 1 <= last;
    const onStack = (level: number, i: number) =>
      computed(level, i) &&
      (level === height || !computed(level + 1, Math.floor(i / 2)));
    const roleOf = (level: number, i: number): Role =>
      onStack(level, i) ? "computed" : computed(level, i) ? "faded" : "default";

    const edges: React.ReactNode[] = [];
    const nodes: React.ReactNode[] = [];
    const stack: string[] = [];
    for (let level = height; level >= 0; level--) {
      for (let i = 0; i < 2 ** (height - level); i++) {
        if (level < height) {
          const done = computed(level + 1, Math.floor(i / 2));
          edges.push(
            <line
              key={`th-${p}-e-${level}-${i}`}
              x1={x(level, i)}
              y1={y(level)}
              x2={x(level + 1, Math.floor(i / 2))}
              y2={y(level + 1)}
              stroke={done ? EDGE_ACTIVE : EDGE}
              strokeOpacity={done ? 0.5 : 1}
              strokeWidth={1.25}
            />,
          );
        }
        const role = roleOf(level, i);
        used.add(role);
        nodes.push(
          <Node
            key={`th-${p}-n-${level}-${i}`}
            x={x(level, i)}
            y={y(level)}
            r={R}
            role={role}
          />,
        );
      }
    }
    // Stack from bottom to top: the stack nodes sorted left to right.
    for (let i = 0; i < leaves; i++) {
      for (let level = height; level >= 0; level--) {
        const idx = i >> level;
        if (i === idx * 2 ** level && onStack(level, idx)) {
          stack.push(level === height ? "root" : coverLabel(level, idx));
        }
      }
    }

    return (
      <g key={`th-${p}`}>
        <text
          x={ox + treeWidth / 2}
          y={oy + 8}
          fontSize={12}
          fontFamily="var(--font-sans)"
          fill={TEXT}
          textAnchor="middle"
        >
          {`After leaf ${last}`}
        </text>
        {edges}
        {nodes}
        {Array.from({ length: leaves }, (_, i) => (
          <text
            key={`th-${p}-l-${i}`}
            x={x(0, i)}
            y={y(0) + R + 11}
            fontSize={10}
            fontFamily="var(--font-mono)"
            fill={TEXT_MUTED}
            textAnchor="middle"
          >
            {i}
          </text>
        ))}
        <text
          x={ox + treeWidth / 2}
          y={y(0) + R + 14 + STACK_LINE / 2 + 4}
          fontSize={11}
          fontFamily="var(--font-mono)"
          fill={TEXT}
          textAnchor="middle"
        >
          {`stack: ${stack.join(", ")}`}
        </text>
      </g>
    );
  });

  return (
    <Figure
      width={cols * panelW}
      height={rows * panelH + PAD}
      caption={caption}
      ariaLabel="Treehash diagram"
      legend={
        legend
          ? legendFor(used, {
              computed: "on the stack",
              faded: "hashed into its parent and discarded",
            })
          : []
      }
    >
      {panels}
    </Figure>
  );
}
