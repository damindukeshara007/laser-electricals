import type { ReactNode } from "react";
import { DrawLine, DrawPath, DrawRect, FadeG, FadePath, Stage } from "./primitives";

/**
 * Broadcast Transmission & Tower Power schematic.
 *
 * Left to right: studio programme feed, transmitter building (RF chain on the
 * top row, power chain below), RF feeder up the tower to the antenna array.
 * Beside the tower: aviation obstruction lighting, air terminal, down
 * conductor and the tower earth ring.
 *
 * Illustrative and not to scale. Server Component: only the animation
 * primitives are client code.
 */

/* Lattice tower geometry ---------------------------------------------------- */
const Y_BASE = 520;
const Y_TOP = 150;
const BAYS = 10;
const STEP = (Y_BASE - Y_TOP) / BAYS;
const XL_BASE = 740;
const XR_BASE = 840;
const XL_TOP = 773;
const XR_TOP = 807;

const lx = (i: number) => XL_BASE + ((XL_TOP - XL_BASE) * i) / BAYS;
const rx = (i: number) => XR_BASE - ((XR_BASE - XR_TOP) * i) / BAYS;
const ly = (i: number) => Y_BASE - STEP * i;
const r1 = (n: number) => Math.round(n * 10) / 10;

const struts = Array.from({ length: BAYS + 1 }, (_, i) =>
  `M${r1(lx(i))} ${r1(ly(i))} H${r1(rx(i))}`,
).join(" ");

const diagonals = Array.from({ length: BAYS }, (_, i) =>
  i % 2 === 0
    ? `M${r1(lx(i))} ${r1(ly(i))} L${r1(rx(i + 1))} ${r1(ly(i + 1))}`
    : `M${r1(rx(i))} ${r1(ly(i))} L${r1(lx(i + 1))} ${r1(ly(i + 1))}`,
).join(" ");

/* Signal and power routes --------------------------------------------------- */
const RF_FEED = "M210 155 H315 V380";
const RF_EXC_AMP = "M360 405 H390";
const RF_AMP_FILT = "M480 405 H510";
const RF_FEEDER = "M590 405 H738 L761 148 V136 H790";
const DOWN_CONDUCTOR = "M790 128 H816 V150 L849 520 V548";
const OBSTRUCTION_CIRCUIT = "M540 506 V594 H712 V58 H785";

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

export function BroadcastTowerSchematic({
  className,
  trigger = "mount",
}: {
  className?: string;
  trigger?: "mount" | "view";
}) {
  return (
    <Stage
      viewBox="0 0 1080 620"
      className={className}
      trigger={trigger}
      title="Broadcast transmission and tower power schematic"
      description="Programme feed from the studio enters the transmitter building and passes through the exciter, RF amplifier and filter. A feeder runs up the lattice tower to the antenna array. Mains and standby generator feed an automatic transfer switch, UPS and transmitter power distribution. A buried circuit powers the aviation obstruction light at the tower top. An air terminal and down conductor connect to the tower earth ring. Illustrative, not to scale."
    >
      <defs>
        <marker
          id="bt-arrow"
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

      {/* Ground level */}
      <DrawLine x1={20} y1={520} x2={1060} y2={520} className="stroke-ink" strokeWidth={2} delay={0} />

      {/* Transmitter building */}
      <DrawRect
        x={250}
        y={330}
        width={400}
        height={190}
        className="fill-none stroke-ink"
        strokeWidth={1.5}
        delay={0.1}
      />

      {/* Studio, mains and generator */}
      <DrawRect x={40} y={110} width={170} height={90} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={0.2} />
      <DrawRect x={40} y={400} width={110} height={50} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={0.25} />
      <DrawRect x={40} y={470} width={110} height={50} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={0.3} />

      {/* RF chain boxes */}
      <DrawRect x={270} y={380} width={90} height={50} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={0.9} />
      <DrawRect x={390} y={380} width={90} height={50} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={1.05} />
      <DrawRect x={510} y={380} width={80} height={50} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={1.2} />

      {/* Power chain boxes */}
      <DrawRect x={270} y={462} width={70} height={44} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={1.5} />
      <DrawRect x={370} y={462} width={70} height={44} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={1.6} />
      <DrawRect x={470} y={462} width={100} height={44} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={1.7} />

      {/* Lattice tower: legs, struts, diagonals */}
      <DrawPath
        d={`M${XL_BASE} ${Y_BASE} L${XL_TOP} ${Y_TOP} M${XR_BASE} ${Y_BASE} L${XR_TOP} ${Y_TOP}`}
        className="fill-none stroke-ink"
        strokeWidth={2}
        delay={0.3}
      />
      <DrawPath d={struts} className="fill-none stroke-ink" strokeWidth={1} delay={0.6} />
      <DrawPath d={diagonals} className="fill-none stroke-ink" strokeWidth={1} delay={0.7} />

      {/* Mast, antenna bays, air terminal */}
      <DrawPath d="M790 34 V150" className="fill-none stroke-ink" strokeWidth={2} delay={1} />
      <DrawRect x={778} y={70} width={24} height={22} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={1.1} />
      <DrawRect x={778} y={100} width={24} height={22} className="fill-canvas stroke-ink" strokeWidth={1.25} delay={1.15} />

      {/* RF signal route */}
      <DrawPath d={RF_FEED} className="fill-none stroke-voltage" strokeWidth={1.5} markerEnd="url(#bt-arrow)" delay={1.0} />
      <DrawPath d={RF_EXC_AMP} className="fill-none stroke-voltage" strokeWidth={1.5} markerEnd="url(#bt-arrow)" delay={1.3} />
      <DrawPath d={RF_AMP_FILT} className="fill-none stroke-voltage" strokeWidth={1.5} markerEnd="url(#bt-arrow)" delay={1.45} />
      <DrawPath d={RF_FEEDER} className="fill-none stroke-voltage" strokeWidth={1.5} delay={1.6} />

      {/* Power circuits (dashed) */}
      <FadePath
        d="M150 425 H210 V474 H270 M150 495 H270 M340 484 H370 M440 484 H470 M520 462 V446 H315 V430 M435 446 V430"
        className="fill-none stroke-ink"
        strokeWidth={1.25}
        strokeDasharray="6 4"
        delay={1.9}
      />
      <FadePath
        d={OBSTRUCTION_CIRCUIT}
        className="fill-none stroke-ink"
        strokeWidth={1.25}
        strokeDasharray="6 4"
        delay={2.2}
      />

      {/* Lightning protection and tower earthing (dotted amber) */}
      <FadePath
        d={DOWN_CONDUCTOR}
        className="fill-none stroke-voltage"
        strokeWidth={1.75}
        strokeDasharray="2 3"
        delay={2.0}
      />
      <DrawPath d="M730 548 H860 M745 548 V574 M797 548 V574 M849 548 V574" className="fill-none stroke-voltage" strokeWidth={1.75} delay={2.3} />

      {/* Symbols and labels fade in once the linework is down */}
      <FadeG delay={2.5}>
        <circle cx={790} cy={34} r={2.5} className="fill-ink" />
        <circle cx={790} cy={58} r={5} className="beacon fill-voltage stroke-ink" strokeWidth={1} />
        <circle cx={849} cy={548} r={3} className="fill-voltage stroke-ink" strokeWidth={1} />
        <circle cx={790} cy={128} r={3} className="fill-voltage stroke-ink" strokeWidth={1} />
      </FadeG>

      <FadeG delay={2.7}>
        {/* Boxes */}
        <T x={125} y={150} anchor="middle">STUDIO /</T>
        <T x={125} y={166} anchor="middle">MASTER CONTROL</T>
        <T x={95} y={421} anchor="middle">MAINS</T>
        <T x={95} y={437} anchor="middle">400 V 3-PH</T>
        <T x={95} y={491} anchor="middle">GENERATOR</T>
        <T x={95} y={507} anchor="middle">STANDBY</T>
        <T x={315} y={409} anchor="middle">EXCITER</T>
        <T x={435} y={409} anchor="middle">RF AMP</T>
        <T x={550} y={409} anchor="middle">FILTER</T>
        <T x={305} y={489} anchor="middle">ATS</T>
        <T x={405} y={489} anchor="middle">UPS</T>
        <T x={520} y={480} anchor="middle">TX POWER</T>
        <T x={520} y={494} anchor="middle">DISTRIBUTION</T>

        {/* Zones and routes */}
        <T x={266} y={352}>TRANSMITTER SITE</T>
        <T x={216} y={144} size={10} className="fill-ink-muted">Programme feed</T>
        <T x={216} y={176} size={10} className="fill-ink-muted">fibre / STL</T>
        <T x={658} y={397} size={10} className="fill-ink-muted">FEEDER</T>
        <T x={704} y={290} anchor="end" size={10} className="fill-ink-muted">Obstruction lighting</T>
        <T x={704} y={304} anchor="end" size={10} className="fill-ink-muted">circuit (buried run)</T>
        <T x={1060} y={512} anchor="end" size={10} className="fill-ink-muted">GROUND LEVEL</T>
      </FadeG>

      {/* Tower call-outs */}
      <FadeG delay={2.9}>
        <path
          d="M794 34 H878 M797 58 H878 M803 81 H878 M790 360 H878 M841 430 H878 M860 548 H878"
          className="fill-none stroke-ink-muted"
          strokeWidth={0.75}
        />
        <circle cx={790} cy={360} r={2} className="fill-ink" />
        <circle cx={841} cy={430} r={2} className="fill-ink" />
        <T x={886} y={38}>Air terminal</T>
        <T x={886} y={62}>Aviation obstruction light</T>
        <T x={886} y={85}>Antenna array</T>
        <T x={886} y={364}>Lattice tower</T>
        <T x={886} y={434}>Down conductor</T>
        <T x={886} y={552}>Tower earth ring</T>
      </FadeG>

      {/* Live layers: signal and current travel in the drawn direction */}
      <FadeG delay={3.1}>
        <path d={`${RF_FEED} ${RF_EXC_AMP} ${RF_AMP_FILT} ${RF_FEEDER}`} className="flow-dots stroke-voltage" />
        <path d="M150 425 H210 V474 H270 M150 495 H270 M340 484 H370 M440 484 H470" className="flow-dots stroke-ink" style={{ animationDuration: "2s" }} />
      </FadeG>

      {/* Key */}
      <FadeG delay={3}>
        <path d="M40 566 H84" className="stroke-voltage" strokeWidth={1.5} />
        <path d="M40 584 H84" className="stroke-ink" strokeWidth={1.25} strokeDasharray="6 4" />
        <path d="M40 602 H84" className="stroke-voltage" strokeWidth={1.75} strokeDasharray="2 3" />
        <T x={96} y={570} size={10} className="fill-ink-muted">RF signal path</T>
        <T x={96} y={588} size={10} className="fill-ink-muted">Power circuit</T>
        <T x={96} y={606} size={10} className="fill-ink-muted">Lightning and earthing</T>
      </FadeG>
    </Stage>
  );
}
