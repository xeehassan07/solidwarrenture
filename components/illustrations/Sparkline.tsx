/**
 * A tiny inline price sparkline used on the market cards - a subtle "trading
 * data" visual that keeps the minimal aesthetic intact. Flat fill, no gradient.
 */
export default function Sparkline({
  values,
  color = "#7c3aed",
}: {
  values: number[];
  color?: string;
}) {
  const w = 96;
  const h = 32;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - 3 - ((v - min) / range) * (h - 6);
    return [x, y] as const;
  });

  const line = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
    .join(" ");
  const area = `${line} L${w},${h} L0,${h} Z`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-8 w-24 shrink-0"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path d={area} fill={color} fillOpacity="0.12" />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
