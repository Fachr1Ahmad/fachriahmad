import { stats } from '@/data/content';

import { Reveal } from './Reveal';

export function Stats() {
    return (
        <section aria-label="Key numbers" className="section border-y border-edge bg-bg-alt">
            <dl className="container-page grid grid-cols-2 gap-x-gutter gap-y-12 xl:grid-cols-4">
                {stats.map((stat) => (
                    <Reveal key={stat.label} className="flex flex-col gap-4 border-t border-edge pt-6">
                        <dt className="section-label">{stat.label}</dt>
                        {/* Shown above its label, so every number sits on the same top line. */}
                        <dd className="order-first text-display-sm font-black tracking-display xl:text-display">
                            {stat.value}
                        </dd>
                    </Reveal>
                ))}
            </dl>
        </section>
    );
}
