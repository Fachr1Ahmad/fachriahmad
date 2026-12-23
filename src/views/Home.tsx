'use client';

import { useEffect } from 'react';

import { About } from '@/components/About';
import { Awards } from '@/components/Awards';
import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { Journey } from '@/components/Journey';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Stats } from '@/components/Stats';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { ProjectCard, Skill } from '@/types';

interface Props {
    projects: ProjectCard[];
    skills: Skill[];
}

export default function Home({ projects, skills }: Props) {
    // Arriving from another page via /#section: scroll once the sections exist.
    useEffect(() => {
        const id = window.location.hash.slice(1);
        if (id) {
            requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
        }
    }, []);

    return (
        <PublicLayout>
            <Hero />
            <Stats />
            <About />
            <Projects projects={projects} />
            <Journey />
            <Skills skills={skills} />
            <Awards />
            <Contact />
        </PublicLayout>
    );
}
