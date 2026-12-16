import type { Metadata } from 'next';

import { allSkills, experienceItems } from '@/data/public';
import { Page } from '@/lib/page';
import About from '@/views/About';

export const metadata: Metadata = {
    title: 'About',
    description: 'Experience and skills of Fachri Ahmad — data management & analytics and full-stack web development.',
};

export default async function AboutPage() {
    const [experiences, skills] = await Promise.all([experienceItems(), allSkills()]);

    return (
        <Page>
            <About experiences={experiences} skills={skills} />
        </Page>
    );
}
