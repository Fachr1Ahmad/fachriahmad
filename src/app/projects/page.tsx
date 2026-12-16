import type { Metadata } from 'next';

import { filterProjects, publishedProjects } from '@/data/public';
import { Page } from '@/lib/page';
import ProjectsIndex from '@/views/Projects/Index';

export const metadata: Metadata = {
    title: 'Projects',
    description: 'Data tools, full-stack websites and team builds by Fachri Ahmad.',
};

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) || null;
const sorted = (values: Iterable<string>) => [...new Set(values)].sort();

export default async function ProjectsPage({ searchParams }: PageProps<'/projects'>) {
    const query = await searchParams;
    const filters = { category: first(query.category), tech: first(query.tech) };
    const projects = await publishedProjects();

    return (
        <Page>
            <ProjectsIndex
                projects={filterProjects(projects, filters)}
                categories={sorted(projects.map((project) => project.category))}
                techs={sorted(projects.flatMap((project) => project.tech_stack))}
                filters={filters}
            />
        </Page>
    );
}
