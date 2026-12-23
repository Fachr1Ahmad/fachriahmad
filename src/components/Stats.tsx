import { stats } from '@/data/content';

import { Reveal } from './Reveal';

export function Stats() {
    return (
        <section aria-label="Key numbers" className="border-y border-edge bg-bg-alt py-12 md:py-section-sm">
            <dl className="container-page grid grid-cols-2 gap-x-gutter gap-y-10 xl:grid-cols-4">
                {stats.map((stat) => (
                    <Reveal key={stat.label} className="flex flex-col gap-4">
                        <dt className="max-w-[26ch] text-small text-muted">{stat.label}</dt>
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
