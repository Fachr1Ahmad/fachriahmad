'use client';

import { useEffect } from 'react';
import { About } from '@/components/About';
import { Achievements } from '@/components/Achievements';
import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { ExperienceItem, ProjectCard, Skill } from '@/types';

interface Props {
    projects: ProjectCard[];
    experiences: ExperienceItem[];
    skills: Skill[];
}

export default function Home({ projects, experiences, skills }: Props) {
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) {
            requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
        }
    }, []);

    return (
        <PublicLayout overHero>
            <Hero />
            <About experiences={experiences} />
            <Skills skills={skills} />
            <Projects projects={projects} />
            <Achievements />
            <Contact />
        </PublicLayout>
    );
}
