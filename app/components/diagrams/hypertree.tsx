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
  // Two layers only: draw every tree of the bottom layer, one under each leaf
  // of the top tree, instead of only the one in use. Trees to the left of the
  // one in use are drawn as already used.
  allTrees?: boolean;
  // Label under each leaf, subscripted with its index within its tree: "pk"
  // gives pk with subscript 0, 1, ...
  leafName?: string;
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
  allTrees = false,
  leafName,
  legend = true,
  caption,
}: HypertreeProps) {
  if (allTrees) {
    if (layers !== 2) throw new Error("Hypertree: allTrees needs exactly 2 layers");
    return (
      <AllTrees
        treeHeight={treeHeight}
        leaves={leaves}
        bottom={bottom}
        leafName={leafName}
        legend={legend}
        caption={caption}
      />
    );
  }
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
      leafName,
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

// Two layers with the whole bottom layer drawn: one tree under each leaf of
// the top tree, so the reader can see that every top leaf has a tree of its own.
const TREE_GAP = 26;

function AllTrees({
  treeHeight,
  leaves,
  bottom,
  leafName,
  legend,
  caption,
}: {
  treeHeight: number;
  leaves?: number[];
  bottom?: string;
  leafName?: string;
  legend: boolean;
  caption?: string;
}) {
  if (treeHeight < 1 || treeHeight > 2) {
    throw new Error("Hypertree: allTrees needs treeHeight 1 or 2");
  }
  const perTree = 2 ** treeHeight;
  const [topLeaf, bottomLeaf] = leaves ?? [1, 2 % perTree];
  if ([topLeaf, bottomLeaf].some((i) => i === undefined || i < 0 || i >= perTree)) {
    throw new Error(`Hypertree: leaves needs 2 entries, each in 0..${perTree - 1}`);
  }

  const labelGap = leafName ? 18 : 0;
  const treeW = perTree * SPACING;
  const layerW = perTree * treeW + (perTree - 1) * TREE_GAP;
  const left = PAD + LABEL_W;
  const blockH = treeHeight * LEVEL_GAP;
  const topTop = PAD + 26 + R;
  const bottomTop = topTop + blockH + 2 * R + labelGap + 84;

  const used = new Set<Role>();
  const elements: React.ReactNode[] = [];

  const top = drawTree({
    height: treeHeight,
    left: left + (layerW - treeW) / 2,
    top: topTop,
    spacing: SPACING,
    levelGap: LEVEL_GAP,
    r: R,
    leaf: topLeaf,
    rootRole: "public",
    leafName,
    keyPrefix: "at-top",
  });
  top.used.forEach((r) => used.add(r));

  const lower = Array.from({ length: perTree }, (_, j) => {
    const t = drawTree({
      height: treeHeight,
      left: left + j * (treeW + TREE_GAP),
      top: bottomTop,
      spacing: SPACING,
      levelGap: LEVEL_GAP,
      r: R,
      leaf: j === topLeaf ? bottomLeaf : undefined,
      used: j < topLeaf ? perTree : j === topLeaf ? bottomLeaf : undefined,
      rootRole: "computed",
      plainRootRole: "default",
      leafName,
      keyPrefix: `at-b${j}`,
    });
    t.used.forEach((r) => used.add(r));
    return t;
  });

  for (const [y, n] of [
    [top.rootY + blockH / 2, 1],
    [lower[0].rootY + blockH / 2, 0],
  ] as const) {
    elements.push(
      <text
        key={`label-${n}`}
        x={PAD}
        y={y}
        fontSize={12}
        fontFamily="var(--font-mono)"
        fill={TEXT_MUTED}
        dominantBaseline="central"
      >
        {`layer ${n}`}
      </text>,
    );
  }

  // Every top leaf signs the root of the tree below it. Only the one in use is
  // highlighted.
  const links = lower.map((t, j) =>
    j === topLeaf ? null : (
      <Arrow
        key={`link-${j}`}
        x1={top.leafX(j)}
        y1={top.leafY}
        x2={t.rootX}
        y2={t.rootY}
        gap1={R + 2 + labelGap}
        gap2={R + 3}
        color={TEXT_MUTED}
        dashed
        width={1}
      />
    ),
  );
  const current = lower[topLeaf];
  elements.push(
    ...links,
    ...top.elements,
    ...lower.flatMap((t) => t.elements),
    <Arrow
      key="sign-top"
      x1={top.leafX(topLeaf)}
      y1={top.leafY}
      x2={current.rootX}
      y2={current.rootY}
      gap1={R + 2 + labelGap}
      gap2={R + 3}
      color={SIGN}
      dashed
      label="signs"
      labelOffset={top.leafX(topLeaf) <= current.rootX ? 22 : -22}
    />,
  );

  let height = current.leafY + R + labelGap + PAD;
  if (bottom) {
    const boxW = Math.max(120, bottom.length * 7.5 + 24);
    const boxH = 28;
    const boxY = current.leafY + R + labelGap + 50;
    const boxX = current.rootX - boxW / 2;
    elements.push(
      <Arrow
        key="sign-bottom"
        x1={current.leafX(bottomLeaf)}
        y1={current.leafY}
        x2={current.rootX}
        y2={boxY}
        gap1={R + 2 + labelGap}
        gap2={1}
        color={SIGN}
        dashed
        label="signs"
        labelOffset={current.leafX(bottomLeaf) <= current.rootX ? 22 : -22}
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
          x={current.rootX}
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

  return (
    <Figure
      width={left + layerW + PAD}
      height={height}
      caption={caption}
      ariaLabel="Hypertree diagram"
      legend={
        legend
          ? legendFor(used, {
              public: "top root, the public key",
              signature: "authentication path",
              computed: "recomputed by the verifier",
              faded: "already used",
            })
          : []
      }
    >
      <text
        x={top.rootX}
        y={top.rootY - R - 9}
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
