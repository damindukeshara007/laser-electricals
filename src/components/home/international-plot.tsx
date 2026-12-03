import { company } from "@/data/company";

/**
 * Position plot: Hikkaduwa and the three overseas countries on a plain
 * lat/long graticule (10 px per degree). Country-level markers, not project
 * sites. Static SVG Server Component.
 */
const LON0 = 45;
const LAT_TOP = 32;
const px = (lon: number) => (lon - LON0) * 10;
const py = (lat: number) => (LAT_TOP - lat) * 10;

const HOME = { x: px(company.geo.longitude), y: py(company.geo.latitude) };

const PLACES = [
  { name: "Dubai, UAE", lon: 55.27, lat: 25.2, dx: 0, dy: -12, anchor: "middle" },
  { name: "Maldives", lon: 73.2, lat: 3.2, dx: -12, dy: 18, anchor: "end" },
  { name: "Myanmar", lon: 96, lat: 21, dx: 0, dy: -12, anchor: "middle" },
] as const;

export function InternationalPlot({ className }: { className?: string }) {
  const lons = [50, 60, 70, 80, 90, 100];
  const lats = [0, 10, 20, 30];
  return (
    <svg
      role="img"
      aria-labelledby="plot-title plot-desc"
      viewBox="0 0 600 340"
      className={className}
    >
      <title id="plot-title">Overseas experience position plot</title>
      <desc id="plot-desc">
        Position plot on a latitude and longitude grid showing Hikkaduwa, Sri
        Lanka, and country-level markers for Dubai in the United Arab Emirates,
        the Maldives and Myanmar. Markers are country positions, not project
        sites.
      </desc>

      {lons.map((lon) => (
        <g key={lon}>
          <line x1={px(lon)} y1={0} x2={px(lon)} y2={320} className="stroke-hairline" strokeWidth={1} />
          <text x={px(lon)} y={335} textAnchor="middle" fontSize={10} className="fill-ink-muted font-mono">{lon}°E</text>
        </g>
      ))}
      {lats.map((lat) => (
        <g key={lat}>
          <line x1={0} y1={py(lat)} x2={600} y2={py(lat)} className="stroke-hairline" strokeWidth={1} />
          <text x={6} y={py(lat) - 4} fontSize={10} className="fill-ink-muted font-mono">{lat}°N</text>
        </g>
      ))}

      {PLACES.map((p) => {
        const x = px(p.lon);
        const y = py(p.lat);
        const cx = (HOME.x + x) / 2;
        const cy = Math.min(HOME.y, y) - 40;
        return (
          <g key={p.name}>
            <path
              d={`M${HOME.x} ${HOME.y} Q${cx} ${cy} ${x} ${y}`}
              className="fill-none stroke-ink-muted"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
            <circle cx={x} cy={y} r={5} className="fill-ink" />
            <text x={x + p.dx} y={y + p.dy} textAnchor={p.anchor} fontSize={12} className="fill-ink font-sans">{p.name}</text>
          </g>
        );
      })}

      <circle cx={HOME.x} cy={HOME.y} r={7} className="fill-voltage stroke-ink" strokeWidth={1.5} />
      <text x={HOME.x + 12} y={HOME.y + 16} fontSize={12} className="fill-ink font-sans font-medium">Hikkaduwa, Sri Lanka</text>
    </svg>
  );
}
