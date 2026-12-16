import type { Metadata } from 'next';

import { allSkills, experienceItems, featuredProjects } from '@/data/public';
import { Page } from '@/lib/page';
import Home from '@/views/Home';

export const metadata: Metadata = {
    title: { absolute: 'Fachri Ahmad — Data Analyst & Full-Stack Developer' },
    description:
        'Portfolio of Fachri Ahmad: data management & analytics, and full-stack web development with Laravel and React.',
};

export default async function HomePage() {
    const [projects, experiences, skills] = await Promise.all([featuredProjects(), experienceItems(), allSkills()]);

    return (
        <Page>
            <Home projects={projects} experiences={experiences} skills={skills} />
        </Page>
    );
}
