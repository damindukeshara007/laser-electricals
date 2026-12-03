import type { ReactNode } from "react";
import { DrawLine, DrawPath, DrawRect, FadeG, FadePath, FadeRect, Stage } from "./primitives";

/**
 * 3-Phase Distribution Busbar Diagram.
 *
 * Utility supply, 4-pole incomer, a busbar assembly (L1 L2 L3 N, with the
 * protective earth bar in amber) and four outgoing ways, each with its own
 * breaker, a 3P+N feeder and a PE spur. Feeder lines cross the PE bar without
 * a dot (no connection); PE spurs join it with a dot.
 *
 * Illustrative single-line representation, no ratings implied.
 */

const WAYS = [
  { x: 225, a: "LIGHTING", b: "DB", breaker: "MCCB" },
  { x: 335, a: "POWER", b: "DB", breaker: "MCCB" },
  { x: 445, a: "PUMPS &", b: "MOTORS", breaker: "MCCB" },
  { x: 555, a: "SPARE", b: "WAY", breaker: "MCCB", spare: true },
] as const;

const PHASE_Y = [146, 160, 174, 188] as const;
const PE_Y = 212;
const BUS_X1 = 170;
const BUS_X2 = 640;

function T({
  x,
  y,
  children,
  anchor = "start",
  size = 11,
  className = "fill-ink",
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  className?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} className={`font-mono ${className}`}>
      {children}
    </text>
  );
}

export function ThreePhaseBusbarSchematic({
  className,
  trigger = "view",
}: {
  className?: string;
  trigger?: "mount" | "view";
}) {
  return (
    <Stage
      viewBox="0 108 760 312"
      className={className}
      trigger={trigger}
      title="3-phase distribution busbar diagram"
      description="A 400 volt, 50 hertz utility supply enters a four-pole incomer. A busbar assembly carries phases L1, L2 and L3, neutral N and a protective earth bar PE. Four outgoing ways each have a breaker and a 3-phase plus neutral feeder: lighting DB, power DB, pumps and motors, and a spare way. A PE spur runs to each load and the PE bar connects to the earth electrode. Illustrative, no ratings implied."
    >
      {/* Busbar supports sit behind the bars */}
      <FadeG delay={0.4}>
        <rect x={296} y={138} width={8} height={82} className="fill-hairline stroke-ink-muted" strokeWidth={0.75} />
        <rect x={516} y={138} width={8} height={82} className="fill-hairline stroke-ink-muted" strokeWidth={0.75} />
      </FadeG>

      {/* Supply, incomer, stubs */}
      <DrawRect x={20} y={126} width={84} height={100} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={0} />
      <DrawPath
        d={PHASE_Y.map((y) => `M104 ${y} H${BUS_X1}`).join(" ")}
        className="fill-none stroke-ink"
        strokeWidth={2}
        delay={0.2}
      />
      <DrawPath d={`M104 ${PE_Y} H${BUS_X1}`} className="fill-none stroke-voltage" strokeWidth={3} delay={0.2} />
      <DrawRect x={122} y={136} width={30} height={84} className="fill-none stroke-ink" strokeWidth={1.5} delay={0.4} />

      {/* Busbar assembly */}
      {PHASE_Y.map((y, i) => (
        <DrawLine
          key={y}
          x1={BUS_X1}
          y1={y}
          x2={BUS_X2}
          y2={y}
          className={i === 3 ? "stroke-ink-muted" : "stroke-ink"}
          strokeWidth={2.5}
          delay={0.6 + i * 0.1}
        />
      ))}
      <DrawLine x1={BUS_X1} y1={PE_Y} x2={BUS_X2} y2={PE_Y} className="stroke-voltage" strokeWidth={4} delay={1} />

      {/* Outgoing ways */}
      {WAYS.map((w, i) => {
        const d = 1.3 + i * 0.25;
        return (
          <g key={w.x}>
            {/* 3P+N feeder (crosses the PE bar without a connection) */}
            <DrawPath d={`M${w.x} 188 V330`} className="fill-none stroke-ink" strokeWidth={1.75} delay={d} />
            {/* PE spur, joined to the bar */}
            <FadePath
              d={`M${w.x + 16} ${PE_Y} V330`}
              className="fill-none stroke-voltage"
              strokeWidth={1.75}
              strokeDasharray="5 3"
              delay={d + 0.1}
            />
            <DrawRect x={w.x - 7} y={258} width={14} height={28} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={d + 0.15} />
            <FadeRect
              x={w.x - 48}
              y={330}
              width={96}
              height={56}
              className="fill-canvas stroke-ink"
              strokeWidth={1.25}
              strokeDasharray={"spare" in w && w.spare ? "5 4" : undefined}
              delay={d + 0.3}
            />
          </g>
        );
      })}

      {/* Earth electrode connection */}
      <DrawPath d={`M610 ${PE_Y} V256`} className="fill-none stroke-voltage" strokeWidth={3} delay={2.2} />
      <DrawPath d="M598 256 H622 M602 262 H618 M606 268 H614" className="fill-none stroke-voltage" strokeWidth={2.5} delay={2.4} />

      {/* Symbols, ticks, dots */}
      <FadeG delay={2.4}>
        {WAYS.map((w) => (
          <g key={w.x}>
            <circle cx={w.x} cy={188} r={3} className="fill-ink" />
            <circle cx={w.x + 16} cy={PE_Y} r={3} className="fill-voltage stroke-ink" strokeWidth={1} />
            <path
              d={`M${w.x - 5} 231 L${w.x + 5} 225 M${w.x - 5} 237 L${w.x + 5} 231 M${w.x - 5} 243 L${w.x + 5} 237`}
              className="fill-none stroke-ink"
              strokeWidth={1.25}
            />
            <path d={`M${w.x - 4} 280 L${w.x + 4} 264`} className="fill-none stroke-ink" strokeWidth={1.25} />
          </g>
        ))}
        <circle cx={610} cy={PE_Y} r={3} className="fill-voltage stroke-ink" strokeWidth={1} />
      </FadeG>

      {/* Labels */}
      <FadeG delay={2.6}>
        <T x={62} y={166} anchor="middle">UTILITY</T>
        <T x={62} y={181} anchor="middle">SUPPLY</T>
        <T x={62} y={199} anchor="middle">400 V</T>
        <T x={62} y={213} anchor="middle">50 Hz</T>
        <T x={137} y={128} anchor="middle">INCOMER</T>
        <T x={137} y={238} anchor="middle" size={10} className="fill-ink-muted">MCCB 4P</T>
        <T x={190} y={124}>BUSBAR ASSEMBLY</T>

        {PHASE_Y.map((y, i) => (
          <T key={y} x={650} y={y + 4}>
            {["L1", "L2", "L3", "N"][i]}
          </T>
        ))}
        <T x={650} y={PE_Y + 4} className="fill-voltage">PE</T>

        {WAYS.map((w) => (
          <g key={w.x}>
            <T x={w.x - 10} y={241} anchor="end" size={10} className="fill-ink-muted">3P+N</T>
            <T x={w.x - 12} y={276} anchor="end" size={10} className="fill-ink-muted">{w.breaker}</T>
            <T x={w.x} y={354} anchor="middle">{w.a}</T>
            <T x={w.x} y={369} anchor="middle">{w.b}</T>
          </g>
        ))}

        <T x={626} y={266}>To earth electrode</T>
        <T x={20} y={408} size={10} className="fill-ink-muted">
          3P+N = L1 L2 L3 + neutral. Amber = protective earth (PE). Crossing without a dot is not a connection.
        </T>
      </FadeG>

      {/* Live layer: current along phase bars and feeders */}
      <FadeG delay={2.8}>
        <path d={`M104 ${PHASE_Y[0]} H${BUS_X2}`} className="flow-dots stroke-ink" style={{ animationDuration: "2.4s" }} />
        {WAYS.map((w) => (
          <path key={w.x} d={`M${w.x} 188 V330`} className="flow-dots stroke-ink" style={{ animationDuration: "1.6s" }} />
        ))}
      </FadeG>
    </Stage>
  );
}
