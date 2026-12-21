import { stats } from '@/data/content';

import { Reveal } from './Reveal';

export function Stats() {
    return (
        <section aria-labelledby="stats-title" className="container-page">
            <h2 id="stats-title" className="sr-only">
                Highlights in numbers
            </h2>
            <ul className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Reveal as="li" key={stat.label} className="card p-6">
                        <p className="font-mono text-heading font-medium text-accent">{stat.value}</p>
                        <p className="mt-2 text-small text-muted">{stat.label}</p>
                    </Reveal>
                ))}
            </ul>
        </section>
    );
}
