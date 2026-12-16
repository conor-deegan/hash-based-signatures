import React from "react";

// Every diagram colours its nodes by the same roles, so a reader learns the
// colour code once: red is secret, green is public, amber travels in the
// signature, blue is what the verifier recomputes.
export type Role =
  | "default"
  | "secret"
  | "public"
  | "signature"
  | "computed"
  | "faded";

type RoleStyle = { stroke: string; fill: string; fillOpacity: number };

export const ROLE_STYLE: Record<Role, RoleStyle> = {
  default: {
    stroke: "hsl(var(--foreground))",
    fill: "hsl(var(--background))",
    fillOpacity: 1,
  },
  secret: { stroke: "#dc2626", fill: "#dc2626", fillOpacity: 0.16 },
  public: { stroke: "#16a34a", fill: "#16a34a", fillOpacity: 0.16 },
  signature: { stroke: "#d97706", fill: "#d97706", fillOpacity: 0.2 },
  computed: {
    stroke: "hsl(var(--accent))",
    fill: "hsl(var(--accent))",
    fillOpacity: 0.16,
  },
  faded: {
    stroke: "hsl(var(--foreground-muted))",
    fill: "hsl(var(--foreground-muted))",
    fillOpacity: 0.1,
  },
};

export const EDGE = "hsl(var(--foreground-muted))";
export const EDGE_ACTIVE = "hsl(var(--accent))";
export const TEXT = "hsl(var(--foreground))";
export const TEXT_MUTED = "hsl(var(--foreground-muted))";

// A maths-style label: an italic serif symbol with an optional subscript or
// superscript, such as x with subscript 3, pk with subscript 0, or H to the 7.
// Unicode sub- and superscript digits render unevenly across fonts, so the
// script is a smaller, shifted tspan instead.
export function MathText({
  x,
  y,
  base,
  sub,
  sup,
  fontSize = 14,
  fill = TEXT,
  anchor = "middle",
}: {
  x: number;
  y: number;
  base: string;
  sub?: string | number;
  sup?: string | number;
  fontSize?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
}) {
  const script = sub ?? sup;
  return (
    <text
      x={x}
      y={y}
      fontSize={fontSize}
      fontFamily="var(--font-serif)"
      fill={fill}
      textAnchor={anchor}
      dominantBaseline="central"
    >
      <tspan fontStyle="italic">{base}</tspan>
      {script !== undefined && (
        <tspan fontSize={fontSize * 0.68} dy={sub !== undefined ? "0.4em" : "-0.6em"}>
          {String(script)}
        </tspan>
      )}
    </text>
  );
}

export function Node({
  x,
  y,
  r,
  role = "default",
  label,
  sub,
  fontSize = 11,
}: {
  x: number;
  y: number;
  r: number;
  role?: Role;
  // With `sub`, drawn as a maths symbol (x with subscript 3); without it, as a
  // plain monospace tag such as a (height, index) position.
  label?: string;
  sub?: string | number;
  fontSize?: number;
}) {
  const s = ROLE_STYLE[role];
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill="hsl(var(--background))"
        stroke="none"
      />
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={s.fill}
        fillOpacity={s.fillOpacity}
        stroke={s.stroke}
        strokeWidth={role === "default" ? 1.25 : 2}
        strokeOpacity={role === "faded" ? 0.6 : 1}
      />
      {label && sub !== undefined && (
        <MathText
          x={x - 1}
          y={y - 1}
          base={label}
          sub={sub}
          fontSize={fontSize}
          fill={role === "faded" ? TEXT_MUTED : TEXT}
        />
      )}
      {label && sub === undefined && (
        <text
          x={x}
          y={y}
          fontSize={fontSize}
          fontFamily="var(--font-mono)"
          fill={role === "faded" ? TEXT_MUTED : TEXT}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {label}
        </text>
      )}
    </g>
  );
}

// A straight arrow from one circle's edge to another's. Drawn by hand rather
// than with an SVG marker, so it needs no ids and renders the same everywhere.
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  gap1 = 0,
  gap2 = 0,
  color = EDGE,
  dashed = false,
  label,
  labelSup,
  labelOffset = -9,
  width = 1.5,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  gap1?: number;
  gap2?: number;
  color?: string;
  dashed?: boolean;
  label?: string;
  // Superscript on the label, such as the 7 in H to the 7 for seven hashes.
  labelSup?: string | number;
  labelOffset?: number;
  width?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const sx = x1 + ux * gap1;
  const sy = y1 + uy * gap1;
  const ex = x2 - ux * gap2;
  const ey = y2 - uy * gap2;
  const head = 7;
  const bx = ex - ux * head;
  const by = ey - uy * head;
  const px = -uy * (head * 0.5);
  const py = ux * (head * 0.5);
  const mx = (sx + ex) / 2;
  const my = (sy + ey) / 2;
  return (
    <g>
      <line
        x1={sx}
        y1={sy}
        x2={bx}
        y2={by}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? "4 3" : undefined}
      />
      <polygon
        points={`${ex},${ey} ${bx + px},${by + py} ${bx - px},${by - py}`}
        fill={color}
      />
      {label && (
        <MathText
          x={mx - uy * labelOffset}
          y={my + ux * labelOffset}
          base={label}
          sup={labelSup}
          fontSize={13}
          fill={color}
        />
      )}
    </g>
  );
}

export type LegendEntry = { role: Role; label: string };

export function Figure({
  width,
  height,
  caption,
  ariaLabel,
  legend = [],
  children,
}: {
  width: number;
  height: number;
  caption?: string;
  ariaLabel: string;
  legend?: LegendEntry[];
  children: React.ReactNode;
}) {
  return (
    <figure className="my-6 flex flex-col items-center not-prose">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        role="img"
        aria-label={caption ?? ariaLabel}
        className="rounded-lg h-auto max-w-full"
      >
        <rect width={width} height={height} fill="hsl(var(--code-background))" />
        {children}
      </svg>
      {legend.length > 0 && (
        <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-sans text-muted">
          {legend.map(({ role, label }) => {
            const s = ROLE_STYLE[role];
            return (
              <span key={role} className="inline-flex items-center gap-1.5">
                <svg width={12} height={12} aria-hidden="true">
                  <circle
                    cx={6}
                    cy={6}
                    r={5}
                    fill={s.fill}
                    fillOpacity={s.fillOpacity}
                    stroke={s.stroke}
                    strokeWidth={1.5}
                  />
                </svg>
                {label}
              </span>
            );
          })}
        </div>
      )}
      {caption && (
        <figcaption className="text-muted text-sm mt-2 italic text-center max-w-md">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// Legend entries for the roles a diagram actually used, in a fixed order.
export function legendFor(
  used: Set<Role>,
  labels: Partial<Record<Role, string>>,
): LegendEntry[] {
  const order: Role[] = ["secret", "public", "signature", "computed", "faded"];
  return order
    .filter((r) => used.has(r) && labels[r])
    .map((r) => ({ role: r, label: labels[r]! }));
}
