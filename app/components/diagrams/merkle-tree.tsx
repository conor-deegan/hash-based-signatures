import React from "react";
import { Figure, TEXT_MUTED, legendFor } from "./shared";
import { drawTree } from "./tree";

type MerkleTreeProps = {
  // Tree height h: 2^h leaves. 1 to 5.
  height: number;
  // Leaf to authenticate. Colours its authentication path (the siblings, which
  // travel in the signature) and the nodes the verifier recomputes up to the root.
  leaf?: number;
  // Leaves with index below this are drawn as already used, for stateful schemes.
  used?: number;
  // Label under each leaf, subscripted with its index: "pk" gives pk₀, pk₁...
  leafName?: string;
  // Write each node's (height, index) position inside it. Heights 1 to 3 only.
  positionLabels?: boolean;
  // Write each node's number, counting from 1 at the root, with the children of
  // node r numbered 2r and 2r+1, as LMS does. Heights 1 to 3 only.
  nodeNumbers?: boolean;
  // Label above the root.
  rootLabel?: string;
  // Legend text for the sibling values that travel in the signature. Defaults to
  // "authentication path"; override where that term has not been taught yet.
  signatureLabel?: string;
  legend?: boolean;
  caption?: string;
};

const SIZES: Record<number, { spacing: number; r: number; levelGap: number }> = {
  1: { spacing: 96, r: 17, levelGap: 66 },
  2: { spacing: 80, r: 17, levelGap: 62 },
  3: { spacing: 60, r: 16, levelGap: 58 },
  4: { spacing: 38, r: 11, levelGap: 50 },
  5: { spacing: 21, r: 7, levelGap: 44 },
};

const PAD = 22;

export function MerkleTree({
  height,
  leaf,
  used,
  leafName,
  positionLabels = false,
  nodeNumbers = false,
  rootLabel = "root",
  signatureLabel = "authentication path",
  legend = true,
  caption,
}: MerkleTreeProps) {
  const size = SIZES[height];
  if (!size) throw new Error("MerkleTree: height must be 1 to 5");
  const leaves = 2 ** height;
  if (leaf !== undefined && (leaf < 0 || leaf >= leaves)) {
    throw new Error(`MerkleTree: leaf ${leaf} is outside 0..${leaves - 1}`);
  }
  if ((positionLabels || nodeNumbers) && height > 3) {
    throw new Error("MerkleTree: node labels only fit trees of height 1 to 3");
  }

  const top = PAD + 20 + size.r;
  const tree = drawTree({
    height,
    left: PAD,
    top,
    ...size,
    leaf,
    used,
    leafName,
    positionLabels,
    nodeNumbers,
    keyPrefix: "mt",
  });

  const width = tree.width + PAD * 2;
  const bottom = tree.leafY + size.r + (leafName ? 22 : 0) + PAD;

  return (
    <Figure
      width={width}
      height={bottom}
      caption={caption}
      ariaLabel="Merkle tree diagram"
      legend={
        legend
          ? legendFor(tree.used, {
              public: "root, the public key",
              signature: signatureLabel,
              computed: "recomputed by the verifier",
              faded: "already used",
            })
          : []
      }
    >
      {rootLabel && (
        <text
          x={tree.rootX}
          y={tree.rootY - size.r - 8}
          fontSize={12}
          fontFamily="var(--font-mono)"
          fill={TEXT_MUTED}
          textAnchor="middle"
        >
          {rootLabel}
        </text>
      )}
      {tree.elements}
    </Figure>
  );
}
