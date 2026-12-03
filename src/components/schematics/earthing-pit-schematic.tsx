import type { ReactNode } from "react";
import { DrawLine, DrawPath, DrawRect, FadeEllipse, FadeG, FadePath, Stage } from "./primitives";

/**
 * Low-Resistance Copper Earthing Pit, cross-section.
 *
 * Inspection chamber with cover, copper earth conductor through a test link
 * to the clamp on a copper rod, the rod in a backfilled drilled hole, soil
 * layers down to a seasonal water table, and the radial paths that fault
 * current takes into the soil.
 *
 * Illustrative and not to scale. No dimensions or resistance values implied.
 */

const RAYS_RIGHT = [280, 340, 400, 450];

function T({
  x,
  y,
  children,
  anchor = "start",
  size = 11,
  className = "fill-ink",
  mono = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  className?: string;
  mono?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      className={`${mono ? "font-mono" : "font-sans"} ${className}`}
    >
      {children}
    </text>
  );
}

export function EarthingPitSchematic({
  className,
  trigger = "view",
}: {
  className?: string;
  trigger?: "mount" | "view";
}) {
  return (
    <Stage
      viewBox="0 0 640 520"
      className={className}
      trigger={trigger}
      title="Low-resistance copper earthing pit cross-section"
      description="A copper earth conductor passes through a test link inside a concrete inspection chamber and clamps to a vertical copper earth rod. The rod sits in a drilled hole filled with low-resistance backfill and passes through topsoil, subsoil and moist clay to a seasonal water table. Fault current disperses radially from the rod into the soil. Soil resistivity falls with depth and moisture. Illustrative, not to scale."
    >
      <defs>
        <pattern id="ep-backfill" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" className="fill-ink-muted" />
          <circle cx="6" cy="6" r="1" className="fill-ink-muted" />
        </pattern>
        <clipPath id="ep-below-chamber">
          <rect x="0" y="222" width="640" height="298" />
        </clipPath>
        <marker
          id="ep-arrow"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="8"
          markerHeight="8"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path d="M0 0 L8 4 L0 8 z" className="fill-voltage" />
        </marker>
      </defs>

      {/* Ground surface (broken at the chamber) and soil layer boundaries */}
      <DrawPath d="M20 120 H250 M390 120 H620" className="fill-none stroke-ink" strokeWidth={2} delay={0} />
      <DrawPath
        d="M20 232 C140 226 260 238 620 232 M20 322 C140 316 260 328 620 322"
        className="fill-none stroke-ink-muted"
        strokeWidth={0.75}
        delay={0.15}
      />
      <FadePath d="M20 412 H620" className="fill-none stroke-ink-muted" strokeWidth={1} strokeDasharray="8 5" delay={0.3} />

      {/* Potential gradient shells around the rod (clipped below the chamber) */}
      <g clipPath="url(#ep-below-chamber)">
      <FadeEllipse cx={320} cy={350} rx={52} ry={72} className="fill-none stroke-ink-muted" strokeWidth={0.75} strokeDasharray="3 4" delay={1.5} />
      <FadeEllipse cx={320} cy={350} rx={92} ry={116} className="fill-none stroke-ink-muted" strokeWidth={0.75} strokeDasharray="3 4" delay={1.65} />
      <FadeEllipse cx={320} cy={350} rx={132} ry={148} className="fill-none stroke-ink-muted" strokeWidth={0.75} strokeDasharray="3 4" delay={1.8} />

      </g>

      {/* Backfilled drilled hole */}
      <DrawRect x={292} y={220} width={56} height={250} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={0.9} />
      <FadeG delay={1.2}>
        <rect x={292} y={220} width={56} height={250} fill="url(#ep-backfill)" />
      </FadeG>

      {/* Inspection chamber: walls, interior, cover */}
      <DrawRect x={250} y={120} width={10} height={100} className="fill-hairline stroke-ink" strokeWidth={1.25} delay={0.4} />
      <DrawRect x={380} y={120} width={10} height={100} className="fill-hairline stroke-ink" strokeWidth={1.25} delay={0.45} />
      <DrawPath d="M260 220 H380" className="fill-none stroke-ink" strokeWidth={1.5} delay={0.55} />
      <DrawRect x={244} y={108} width={152} height={12} className="fill-ink stroke-ink" strokeWidth={1} delay={0.6} />

      {/* Copper rod, clamp, conductor and test link */}
      <DrawRect x={316} y={176} width={8} height={294} className="fill-voltage stroke-ink" strokeWidth={1} delay={0.7} />
      <DrawPath d="M316 470 L320 486 L324 470" className="fill-voltage stroke-ink" strokeWidth={1} delay={1.0} />
      <DrawRect x={310} y={160} width={20} height={16} className="fill-voltage-bright stroke-ink" strokeWidth={1.25} delay={1.1} />
      <DrawPath d="M40 164 H282 M296 164 H310" className="fill-none stroke-voltage" strokeWidth={3} delay={1.1} />
      <DrawRect x={282} y={157} width={14} height={14} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={1.25} />

      {/* Fault current rays: out from the backfill into the soil */}
      {RAYS_RIGHT.map((y, i) => (
        <g key={y}>
          <DrawPath d={`M348 ${y} H452`} className="fill-none stroke-voltage" strokeWidth={1.25} markerEnd="url(#ep-arrow)" delay={2 + i * 0.12} />
          <DrawPath d={`M292 ${y} H188`} className="fill-none stroke-voltage" strokeWidth={1.25} markerEnd="url(#ep-arrow)" delay={2 + i * 0.12} />
        </g>
      ))}

      {/* Resistivity gradient arrow */}
      <DrawLine x1={606} y1={140} x2={606} y2={490} className="stroke-ink-muted" strokeWidth={1} markerEnd="url(#ep-arrow)" delay={2.2} />

      {/* Soil and structure labels */}
      <FadeG delay={2.5}>
        <T x={24} y={222} className="fill-ink-muted">Topsoil</T>
        <T x={24} y={282} className="fill-ink-muted">Subsoil</T>
        <T x={24} y={372} className="fill-ink-muted">Moist clay</T>
        <T x={24} y={462} className="fill-ink-muted">Saturated layer</T>
        <T x={24} y={112} size={10} mono className="fill-ink-muted">GROUND LEVEL</T>

        <T x={40} y={154}>Copper earth conductor</T>
        <T x={30} y={78}>Test link: open to</T>
        <T x={30} y={92}>measure earth resistance</T>
        <path d="M150 98 L283 157" className="fill-none stroke-ink-muted" strokeWidth={0.75} />
        <circle cx={283} cy={157} r={2} className="fill-ink" />

        <path d="M396 114 H480 M324 190 H480 M348 262 H480" className="fill-none stroke-ink-muted" strokeWidth={0.75} />
        <circle cx={324} cy={190} r={2} className="fill-ink" />
        <circle cx={348} cy={262} r={2} className="fill-ink" />
        <T x={486} y={118}>Inspection chamber cover</T>
        <T x={486} y={194}>Copper earth rod</T>
        <T x={486} y={266}>Low-resistance backfill</T>
        <T x={486} y={338}>Fault current disperses</T>
        <T x={486} y={352}>radially into the soil</T>
        <T x={486} y={406} className="fill-ink-muted">Seasonal water table</T>

        <text
          x={626}
          y={315}
          textAnchor="middle"
          fontSize={11}
          transform="rotate(90 626 315)"
          className="font-sans fill-ink-muted"
        >
          Soil resistivity falls with depth and moisture
        </text>
      </FadeG>

      {/* Live layer: fault current dispersing */}
      <FadeG delay={3}>
        {RAYS_RIGHT.map((y) => (
          <g key={y}>
            <path d={`M348 ${y} H452`} className="flow-dots stroke-voltage" />
            <path d={`M292 ${y} H188`} className="flow-dots stroke-voltage" />
          </g>
        ))}
      </FadeG>
    </Stage>
  );
}
