import {
  IconInstagram,
  IconWhatsapp,
  IconLinkedin,
  IconFacebook,
  IconBrowser,
  IconGoogle,
} from "@/components/icons";

const LEFT_NODES = [
  { icon: IconInstagram, box: [56, 40, 56, 56] as const, path: "M112,68 L260,68 L260,164 L430,164" },
  { icon: IconWhatsapp, box: [10, 172, 56, 56] as const, path: "M66,200 L200,200 L200,200 L414,200" },
  { icon: IconLinkedin, box: [56, 304, 56, 56] as const, path: "M112,332 L260,332 L260,236 L430,236" },
];

const RIGHT_NODES = [
  { icon: IconFacebook, box: [788, 40, 56, 56] as const, path: "M788,68 L640,68 L640,164 L470,164" },
  { icon: IconBrowser, box: [834, 172, 56, 56] as const, path: "M834,200 L700,200 L700,200 L486,200" },
  { icon: IconGoogle, box: [788, 304, 56, 56] as const, path: "M788,332 L640,332 L640,236 L470,236" },
];

const NODES = [...LEFT_NODES, ...RIGHT_NODES];

function NodeBox({ icon: Icon, box, delay }: { icon: typeof IconInstagram; box: readonly [number, number, number, number]; delay: number }) {
  const [x, y, w, h] = box;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        fill="#2e4163"
        fillOpacity={0.55}
        stroke="#8f9bb4"
        strokeOpacity={0.35}
      />
      <foreignObject x={x + w / 2 - 12} y={y + h / 2 - 12} width={24} height={24}>
        <div className="flex h-6 w-6 items-center justify-center text-brand-cream">
          <Icon className="h-5 w-5" />
        </div>
      </foreignObject>
      <animate
        attributeName="opacity"
        values="0.7;1;0.7"
        dur="4s"
        begin={`${delay}s`}
        repeatCount="indefinite"
      />
    </g>
  );
}

export default function HeroNetwork() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <svg viewBox="0 0 900 400" className="w-full" role="img" aria-label="FeedCraft Media connecting every platform you use">
        <defs>
          <filter id="chipGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <linearGradient id="chipFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#33456a" />
            <stop offset="1" stopColor="#171f30" />
          </linearGradient>
        </defs>

        {/* circuit traces */}
        {NODES.map((node, i) => (
          <path
            key={`line-${i}`}
            d={node.path}
            fill="none"
            stroke="#8f9bb4"
            strokeOpacity={0.28}
            strokeWidth={1.5}
          />
        ))}

        {/* flowing energy dots */}
        {NODES.map((node, i) => (
          <circle key={`dot-${i}`} r={3.2} fill="#f3dec8">
            <animateMotion
              dur="3.2s"
              begin={`${i * 0.4}s`}
              repeatCount="indefinite"
              path={node.path}
            />
          </circle>
        ))}

        {/* chip glow halo */}
        <rect x={414} y={164} width={72} height={72} rx={18} fill="#bca596" opacity={0.35} filter="url(#chipGlow)">
          <animate attributeName="opacity" values="0.25;0.5;0.25" dur="3.4s" repeatCount="indefinite" />
        </rect>

        {/* chip */}
        <rect x={414} y={164} width={72} height={72} rx={18} fill="url(#chipFill)" stroke="#bca596" strokeOpacity={0.55} strokeWidth={1.5} />
        <text x={450} y={210} textAnchor="middle" fontSize={24} fontWeight={700} fill="#fbfaf9" fontFamily="inherit">
          FC
        </text>

        {/* nodes */}
        {NODES.map((node, i) => (
          <NodeBox key={`node-${i}`} icon={node.icon} box={node.box} delay={i * 0.5} />
        ))}
      </svg>
    </div>
  );
}
