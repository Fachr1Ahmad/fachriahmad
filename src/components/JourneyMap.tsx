'use client';

import { m, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

// Simplified Sumatra and Java outlines, projected as x = (lon − 95) × 20, y = (6 − lat) × 20.
const SUMATRA =
    'M6 10 L42 16 L74 48 L128 86 L168 136 L198 166 L218 188 L216 236 L190 238 L146 196 L100 138 L96 120 L80 90 L40 50 Z';
const JAVA = 'M218 240 L236 242 L272 254 L308 258 L354 264 L388 276 L388 292 L320 286 L270 276 L230 268 L204 256 Z';

const VIEW = { width: 400, height: 300 };

const cities = [
    { name: 'Padang Panjang', x: 108, y: 129, label: 'translate-x-4 -translate-y-1/2' },
    { name: 'Lampung', x: 205, y: 229, label: '-ml-4 -translate-x-full -translate-y-1/2' },
    { name: 'Jakarta', x: 237, y: 246, label: 'translate-x-4' },
] as const;

const LEG_TO_LAMPUNG = 'M108 129 C150 150 175 190 205 229';
const LEG_TO_JAKARTA = 'M205 229 Q222 232 237 246';

// Thresholds follow the chapters: Lampung is reached in chapter 2, Jakarta in chapter 4.
export function JourneyMap({ progress }: { progress: MotionValue<number> }) {
    const reduce = useReducedMotion();
    const full = useMotionValue(1);
    const leg1 = useTransform(progress, [0.05, 0.2], [0, 1]);
    const leg2 = useTransform(progress, [0.4, 0.52], [0, 1]);
    // Not-yet-reached cities dim to 0.6, not lower, so their labels still meet 4.5:1 contrast.
    const lampung = useTransform(progress, [0.18, 0.22], [0.6, 1]);
    const jakarta = useTransform(progress, [0.5, 0.54], [0.6, 1]);
    const visibility = reduce ? [full, full, full] : [full, lampung, jakarta];

    return (
        <figure className="card p-6">
            <div
                role="img"
                aria-label="Map of my route: Padang Panjang in West Sumatra, then Lampung, then Jakarta"
                className="relative aspect-map w-full"
            >
                <svg
                    viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
                    className="absolute inset-0 h-full w-full"
                    aria-hidden
                >
                    <g className="fill-bg stroke-edge" strokeWidth={1.5} strokeLinejoin="round">
                        <path d={SUMATRA} />
                        <path d={JAVA} />
                    </g>
                    <g className="stroke-accent" fill="none" strokeWidth={2.5} strokeLinecap="round">
                        <m.path d={LEG_TO_LAMPUNG} style={{ pathLength: reduce ? full : leg1 }} />
                        <m.path d={LEG_TO_JAKARTA} style={{ pathLength: reduce ? full : leg2 }} />
                    </g>
                    {cities.map((city, i) => (
                        <m.circle
                            key={city.name}
                            cx={city.x}
                            cy={city.y}
                            r={5}
                            className="fill-fg stroke-bg"
                            strokeWidth={2}
                            style={{ opacity: visibility[i] }}
                        />
                    ))}
                </svg>

                {/* Labels are HTML so they stay at the 12px token instead of scaling with the SVG. */}
                {cities.map((city, i) => (
                    <m.span
                        key={city.name}
                        aria-hidden
                        className={`absolute font-mono text-label whitespace-nowrap text-fg ${city.label}`}
                        style={{
                            left: `${(city.x / VIEW.width) * 100}%`,
                            top: `${(city.y / VIEW.height) * 100}%`,
                            opacity: visibility[i],
                        }}
                    >
                        {city.name}
                    </m.span>
                ))}
            </div>
            <figcaption className="section-label mt-4">Padang Panjang → Lampung → Jakarta</figcaption>
        </figure>
    );
}
