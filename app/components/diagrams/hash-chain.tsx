import React from "react";
import {
  Arrow,
  EDGE,
  EDGE_ACTIVE,
  Figure,
  Node,
  Role,
  TEXT_MUTED,
  legendFor,
} from "./shared";

type HashChainProps = {
  // Number of hash steps. The chain has length + 1 values, x_0 to x_length.
  length: number;
  // Position revealed in a signature. An array draws one chain per entry, as in
  // a Winternitz signature; use null for a chain with nothing revealed.
  revealed?: number | null | (number | null)[];
  // Colour the values the verifier recomputes from the revealed one.
  verify?: boolean;
  // Base name for the values, subscripted with the position: x gives x₀, x₁...
  name?: string;
  // Explicit label for each position, overriding name: ["x", "y"] for a chain
  // of length 1 written as x and y = H(x). Short chains only.
  labels?: string[];
  // One label per chain, shown to its left, such as "digit 0".
  rowLabels?: string[];
  // Label on each hash arrow.
  arrowLabel?: string;
  // Show a legend for the colours used.
  legend?: boolean;
  caption?: string;
};

const R = 18;
const STEP = 76;
const ROW = 66;
const PAD = 22;
const MAX_FULL = 9;

// Which positions to draw. Short chains are drawn in full; a long chain keeps
// its two ends and the neighbourhood of each revealed value, and the skipped
// stretch becomes one dashed arrow labelled with the number of hashes.
function visiblePositions(length: number, revealed: (number | null)[]) {
  if (length + 1 <= MAX_FULL) {
    return Array.from({ length: length + 1 }, (_, i) => i);
  }
  const keep = new Set([0, 1, length - 1, length]);
  for (const r of revealed) {
    if (r === null) continue;
    for (const i of [r - 1, r, r + 1]) {
      if (i >= 0 && i <= length) keep.add(i);
    }
  }
  return [...keep].sort((a, b) => a - b);
}

function roleOf(
  i: number,
  length: number,
  r: number | null,
  verify: boolean,
): Role {
  if (r !== null && i === r) return "signature";
  if (i === 0) return "secret";
  if (i === length) return "public";
  if (verify && r !== null && i > r) return "computed";
  return "default";
}

export function HashChain({
  length,
  revealed = null,
  verify = false,
  name = "x",
  labels,
  rowLabels,
  arrowLabel = "H",
  legend = true,
  caption,
}: HashChainProps) {
  if (!Number.isInteger(length) || length < 1) {
    throw new Error("HashChain: length must be a whole number of at least 1");
  }
  const rows = Array.isArray(revealed) ? revealed : [revealed];
  for (const r of rows) {
    if (r !== null && (r < 0 || r > length)) {
      throw new Error(`HashChain: revealed position ${r} is outside 0..${length}`);
    }
  }

  if (labels && labels.length !== length + 1) {
    throw new Error(`HashChain: labels needs ${length + 1} entries, one per position`);
  }
  const cols = visiblePositions(length, rows);
  const labelWidth = rowLabels ? 78 : 0;
  const width = PAD * 2 + labelWidth + (cols.length - 1) * STEP + R * 2;
  const height = PAD * 2 + (rows.length - 1) * ROW + R * 2 + 10;
  const xOf = (c: number) => PAD + labelWidth + R + c * STEP;
  const yOf = (row: number) => PAD + 6 + R + row * ROW;

  const used = new Set<Role>();
  const elements: React.ReactNode[] = [];

  rows.forEach((r, row) => {
    const y = yOf(row);
    if (rowLabels?.[row]) {
      elements.push(
        <text
          key={`label-${row}`}
          x={PAD}
          y={y}
          fontSize={12}
          fontFamily="var(--font-mono)"
          fill={TEXT_MUTED}
          dominantBaseline="central"
        >
          {rowLabels[row]}
        </text>,
      );
    }

    cols.forEach((pos, c) => {
      if (c === 0) return;
      const prev = cols[c - 1];
      const steps = pos - prev;
      const active = verify && r !== null && prev >= r;
      elements.push(
        <Arrow
          key={`a-${row}-${c}`}
          x1={xOf(c - 1)}
          y1={y}
          x2={xOf(c)}
          y2={y}
          gap1={R + 2}
          gap2={R + 2}
          color={active ? EDGE_ACTIVE : EDGE}
          dashed={steps > 1}
          label={arrowLabel}
          labelSup={steps > 1 ? steps : undefined}
          labelOffset={-11}
        />,
      );
    });

    cols.forEach((pos, c) => {
      const role = roleOf(pos, length, r, verify);
      used.add(role);
      elements.push(
        <Node
          key={`n-${row}-${pos}`}
          x={xOf(c)}
          y={y}
          r={R}
          role={role}
          label={labels ? labels[pos] : name}
          sub={labels ? "" : pos}
          fontSize={
            (labels ? labels[pos].length : name.length + String(pos).length) > 3
              ? 13
              : 15
          }
        />,
      );
    });
  });

  const anyRevealed = rows.some((r) => r !== null);

  return (
    <Figure
      width={width}
      height={height}
      caption={caption}
      ariaLabel="Hash chain diagram"
      legend={
        legend
          ? legendFor(used, {
              secret: "secret start",
              public: length === 1 ? "public key" : "public end",
              signature: anyRevealed ? "revealed in the signature" : undefined,
              computed: "recomputed by the verifier",
            })
          : []
      }
    >
      {elements}
    </Figure>
  );
}
