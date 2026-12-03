/** Small moving pictures that show what each project does. They are decoration only. */
export function ProjectArt({ repo }: { repo: string }) {
  const Art = { "multi-tenant-saas-api": Tenants, "stripe-payments-api": Webhooks, "clean-architecture-cqrs": Layers }[repo];
  return Art ? <Art /> : null;
}

const frame = { className: "art", viewBox: "0 0 400 260", "aria-hidden": true } as const;

function Tenants() {
  const tenants = [["tenant A", "#a38bff"], ["tenant B", "#5fd9f5"], ["tenant C", "#7de2a8"]];
  return (
    <svg {...frame}>
      {tenants.map(([name, color], col) => (
        <g key={name} transform={`translate(${34 + col * 116} 40)`}>
          <rect width="100" height="180" rx="12" fill="#0d101a" stroke="#2d3348" />
          <text x="50" y="26" textAnchor="middle">{name}</text>
          {[0, 1, 2, 3].map((row) => (
            <rect key={row} className="blink" style={{ "--d": `${col * 0.8 + row * 0.15}s` } as React.CSSProperties}
              x="14" y={46 + row * 32} width={72 - (row % 2) * 18} height="16" rx="5" fill={color} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Webhooks() {
  const rows = [["evt_1", "saved", "#7de2a8"], ["evt_2", "saved", "#7de2a8"], ["evt_1", "skipped", "#ffb86b"]];
  return (
    <svg {...frame}>
      <rect x="26" y="50" width="84" height="160" rx="14" fill="#0d101a" stroke="#a38bff" />
      <text x="68" y="134" textAnchor="middle">Stripe</text>
      <rect x="210" y="50" width="164" height="160" rx="14" fill="#0d101a" stroke="#5fd9f5" />
      {rows.map(([id, result, color], i) => (
        <g key={i}>
          <line x1="110" x2="210" y1={84 + i * 46} y2={84 + i * 46} stroke="#2d3348" strokeDasharray="4 5" />
          <circle className="packet" style={{ "--to": "84px", "--d": `${i * 1.1}s` } as React.CSSProperties} cx="118" cy={84 + i * 46} r="6" fill={color} />
          <text x="226" y={88 + i * 46}>{id}</text>
          <text x="360" y={88 + i * 46} textAnchor="end" style={{ fill: color }}>{result}</text>
        </g>
      ))}
    </svg>
  );
}

function Layers() {
  const rings = [["API", 112, "#5fd9f5", "22s"], ["Application", 76, "#a38bff", "15s"], ["Domain", 40, "#7de2a8", "9s"]] as const;
  return (
    <svg {...frame}>
      {rings.map(([name, r, color, time]) => (
        <g key={name}>
          <circle cx="200" cy="130" r={r} fill="#0d101a" stroke={color} strokeOpacity="0.45" />
          <g className="orbit" style={{ "--t": time } as React.CSSProperties}>
            <circle cx={200 + r} cy="130" r="6" fill={color} />
          </g>
          <text x="200" y={r === 40 ? 134 : 130 - r + 20} textAnchor="middle">{name}</text>
        </g>
      ))}
    </svg>
  );
}
