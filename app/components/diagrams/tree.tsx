import React from "react";
import { EDGE, EDGE_ACTIVE, MathText, Node, Role, TEXT, TEXT_MUTED } from "./shared";

// Positions in a binary hash tree use (height, index): height 0 is the leaves,
// height h is the root, and index counts from 0 at the left of each level. The
// course fixes this convention in its Merkle tree chapter; keep them in step.

export type TreeOptions = {
  height: number;
  left: number; // x of the left edge of the leftmost leaf slot
  top: number; // y of the root's centre
  spacing: number; // horizontal distance between neighbouring leaves
  levelGap: number; // vertical distance between levels
  r: number; // node radius
  leaf?: number; // leaf being authenticated: colours its path and siblings
  used?: number; // leaves with index below this are spent
  rootRole?: Role; // role of the root when a leaf is selected, default public
  plainRootRole?: Role; // role of the root when no leaf is selected
  leafName?: string; // label under each leaf, subscripted with its index
  positionLabels?: boolean; // write (height, index) inside each node
  nodeNumbers?: boolean; // write the LMS node number: 1 at the root, 2r and 2r+1 below r
  keyPrefix: string;
};

export type TreeResult = {
  elements: React.ReactNode[];
  used: Set<Role>;
  width: number;
  rootX: number;
  rootY: number;
  leafX: (i: number) => number;
  leafY: number;
};

export function drawTree(o: TreeOptions): TreeResult {
  const { height: h, left, top, spacing, levelGap, r } = o;
  const leaves = 2 ** h;
  const x = (level: number, i: number) =>
    left + spacing / 2 + (i * 2 ** level + (2 ** level - 1) / 2) * spacing;
  const y = (level: number) => top + (h - level) * levelGap;

  // Ancestors of the selected leaf, keyed by level, and their siblings.
  const onPath = new Map<number, number>();
  const sibling = new Map<number, number>();
  if (o.leaf !== undefined) {
    let i = o.leaf;
    for (let level = 0; level <= h; level++) {
      onPath.set(level, i);
      if (level < h) sibling.set(level, i ^ 1);
      i = Math.floor(i / 2);
    }
  }

  const roleOf = (level: number, i: number): Role => {
    if (level === h) {
      return o.leaf !== undefined
        ? (o.rootRole ?? "public")
        : (o.plainRootRole ?? "public");
    }
    if (onPath.get(level) === i) return "computed";
    if (sibling.get(level) === i) return "signature";
    if (level === 0 && o.used !== undefined && i < o.used) return "faded";
    return "default";
  };

  const used = new Set<Role>();
  const edges: React.ReactNode[] = [];
  const nodes: React.ReactNode[] = [];
  const labels: React.ReactNode[] = [];

  for (let level = 0; level <= h; level++) {
    const count = 2 ** (h - level);
    for (let i = 0; i < count; i++) {
      if (level < h) {
        const active = onPath.get(level) === i;
        edges.push(
          <line
            key={`${o.keyPrefix}-e-${level}-${i}`}
            x1={x(level, i)}
            y1={y(level)}
            x2={x(level + 1, Math.floor(i / 2))}
            y2={y(level + 1)}
            stroke={active ? EDGE_ACTIVE : EDGE}
            strokeWidth={active ? 2 : 1.25}
          />,
        );
      }
      const role = roleOf(level, i);
      used.add(role);
      nodes.push(
        <Node
          key={`${o.keyPrefix}-n-${level}-${i}`}
          x={x(level, i)}
          y={y(level)}
          r={r}
          role={role}
          label={
            o.positionLabels
              ? `${level},${i}`
              : o.nodeNumbers
                ? `${2 ** (o.height - level) + i}`
                : undefined
          }
          fontSize={r >= 15 ? 10 : 8}
        />,
      );
    }
  }

  if (o.leafName) {
    for (let i = 0; i < leaves; i++) {
      labels.push(
        <MathText
          key={`${o.keyPrefix}-l-${i}`}
          x={x(0, i)}
          y={y(0) + r + 12}
          base={o.leafName}
          sub={i}
          fontSize={spacing >= 40 ? 14 : 11}
          fill={o.used !== undefined && i < o.used ? TEXT_MUTED : TEXT}
        />,
      );
    }
  }

  return {
    elements: [...edges, ...nodes, ...labels],
    used,
    width: leaves * spacing,
    rootX: x(h, 0),
    rootY: y(h),
    leafX: (i: number) => x(0, i),
    leafY: y(0),
  };
}
