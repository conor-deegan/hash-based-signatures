import React from "react";
import {
  Arrow,
  Figure,
  ROLE_STYLE,
  Role,
  TEXT,
  TEXT_MUTED,
  legendFor,
} from "./shared";
import { drawTree } from "./tree";

type HypertreeProps = {
  // Number of layers d. 2 to 4.
  layers: number;
  // Height of each tree in the hypertree. 1 to 3.
  treeHeight: number;
  // The leaf used in each layer, listed from the top layer down. Defaults to a
  // spread of positions so the path is visible.
  leaves?: number[];
  // What the bottom layer's leaf signs, drawn as a box, such as "message" or
  // "FORS public key". Omit for no box.
  bottom?: string;
  // Draw faded neighbour trees beside each lower layer, as a reminder that every
  // leaf of the layer above has a tree of its own.
  showOtherTrees?: boolean;
  legend?: boolean;
  caption?: string;
};

const PAD = 22;
const SPACING = 40;
const R = 12;
const LEVEL_GAP = 42;
const LABEL_W = 66;
const GHOST_W = 62;
const SIGN = ROLE_STYLE.signature.stroke;

export function Hypertree({
  layers,
  treeHeight,
  leaves,
  bottom,
  showOtherTrees = true,
  legend = true,
  caption,
}: HypertreeProps) {
  if (layers < 2 || layers > 4) throw new Error("Hypertree: layers must be 2 to 4");
  if (treeHeight < 1 || treeHeight > 3) {
    throw new Error("Hypertree: treeHeight must be 1 to 3");
  }
  const perTree = 2 ** treeHeight;
  const path = leaves ?? Array.from({ length: layers }, (_, k) => (k * 3 + 1) % perTree);
  if (path.length !== layers || path.some((i) => i < 0 || i >= perTree)) {
    throw new Error(
      `Hypertree: leaves needs ${layers} entries, each in 0..${perTree - 1}`,
    );
  }

  const treeW = perTree * SPACING;
  const left = PAD + LABEL_W + (showOtherTrees ? GHOST_W : 0);
  const blockH = treeHeight * LEVEL_GAP;
  const blockGap = 2 * R + 58;
  const firstTop = PAD + 26 + R;
  const topOf = (k: number) => firstTop + k * (blockH + blockGap);

  const used = new Set<Role>();
  const elements: React.ReactNode[] = [];
  const trees = path.map((leaf, k) => {
    const t = drawTree({
      height: treeHeight,
      left,
      top: topOf(k),
      spacing: SPACING,
      levelGap: LEVEL_GAP,
      r: R,
      leaf,
      rootRole: k === 0 ? "public" : "computed",
      keyPrefix: `ht${k}`,
    });
    t.used.forEach((role) => used.add(role));
    return t;
  });

  trees.forEach((t, k) => {
    const layerNumber = layers - 1 - k;
    elements.push(
      <text
        key={`label-${k}`}
        x={PAD}
        y={t.rootY + blockH / 2}
        fontSize={12}
        fontFamily="var(--font-mono)"
        fill={TEXT_MUTED}
        dominantBaseline="central"
      >
        {`layer ${layerNumber}`}
      </text>,
    );

    if (showOtherTrees && k > 0) {
      const ghost = (cx: number, key: string) => (
        <g key={key}>
          <polygon
            points={`${cx},${t.rootY} ${cx - 20},${t.leafY} ${cx + 20},${t.leafY}`}
            fill={ROLE_STYLE.faded.fill}
            fillOpacity={ROLE_STYLE.faded.fillOpacity}
            stroke={ROLE_STYLE.faded.stroke}
            strokeOpacity={0.6}
            strokeWidth={1}
          />
        </g>
      );
      const lx = left - GHOST_W / 2 - 4;
      const rx = left + treeW + GHOST_W / 2 + 4;
      elements.push(ghost(lx, `gl-${k}`), ghost(rx, `gr-${k}`));
    }

    elements.push(...t.elements);
  });

  // The leaf used in each layer signs the root of the tree below it.
  trees.forEach((t, k) => {
    if (k === trees.length - 1) return;
    const next = trees[k + 1];
    elements.push(
      <Arrow
        key={`sign-${k}`}
        x1={t.leafX(path[k])}
        y1={t.leafY}
        x2={next.rootX}
        y2={next.rootY}
        gap1={R + 2}
        gap2={R + 3}
        color={SIGN}
        dashed
        label="signs"
        labelOffset={t.leafX(path[k]) <= next.rootX ? 22 : -22}
      />,
    );
  });

  const last = trees[trees.length - 1];
  let height = last.leafY + R + PAD;
  if (bottom) {
    const boxW = Math.max(120, bottom.length * 7.5 + 24);
    const boxH = 28;
    const boxY = last.leafY + R + 54;
    const boxX = last.rootX - boxW / 2;
    elements.push(
      <Arrow
        key="sign-bottom"
        x1={last.leafX(path[path.length - 1])}
        y1={last.leafY}
        x2={last.rootX}
        y2={boxY}
        gap1={R + 2}
        gap2={1}
        color={SIGN}
        dashed
        label="signs"
        labelOffset={last.leafX(path[path.length - 1]) <= last.rootX ? 22 : -22}
      />,
      <g key="bottom-box">
        <rect
          x={boxX}
          y={boxY}
          width={boxW}
          height={boxH}
          rx={5}
          fill="hsl(var(--background))"
          stroke="hsl(var(--foreground))"
          strokeWidth={1.25}
        />
        <text
          x={last.rootX}
          y={boxY + boxH / 2}
          fontSize={12}
          fontFamily="var(--font-mono)"
          fill={TEXT}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {bottom}
        </text>
      </g>,
    );
    height = boxY + boxH + PAD;
  }

  const width =
    PAD * 2 + LABEL_W + treeW + (showOtherTrees ? GHOST_W * 2 + 20 : 0);

  return (
    <Figure
      width={width}
      height={height}
      caption={caption}
      ariaLabel="Hypertree diagram"
      legend={
        legend
          ? legendFor(used, {
              public: "top root, the public key",
              signature: "authentication path",
              computed: "recomputed by the verifier",
            })
          : []
      }
    >
      <text
        x={trees[0].rootX}
        y={trees[0].rootY - R - 9}
        fontSize={12}
        fontFamily="var(--font-mono)"
        fill={TEXT_MUTED}
        textAnchor="middle"
      >
        public key
      </text>
      {elements}
    </Figure>
  );
}
