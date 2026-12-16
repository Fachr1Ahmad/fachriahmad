'use client';

import { Link } from '@/lib/inertia';
import { ExternalLink, Pencil, Plus, Star, Trash2 } from 'lucide-react';
import { MoveButtons, StateBadge, confirmDelete, type PublishState } from '@/components/admin/ListControls';
import { AdminLayout } from '@/layouts/AdminLayout';

interface ProjectRow {
    id: number;
    title: string;
    slug: string;
    category: string;
    is_featured: boolean;
    status: PublishState;
    published_at: string | null;
    thumbnail_url: string | null;
    updated_at: string;
}

export default function ProjectsIndex({ projects }: { projects: ProjectRow[] }) {
    const destroy = (project: ProjectRow) =>
        confirmDelete(`/admin/projects/${project.slug}`, project.title, { preserveScroll: true });

    return (
        <AdminLayout
            title="Projects"
            actions={
                <Link href="/admin/projects/create" className="pill h-10 bg-hot px-4 text-white">
                    <Plus size={16} aria-hidden /> New project
                </Link>
            }
        >
            <p className="mb-5 text-mid">
                The order here is the order on the site. Featured projects also appear on the home page.
            </p>

            {projects.length === 0 ? (
                <div className="card-hard rounded-lg bg-paper p-8">
                    <p className="caps text-h3">No projects yet</p>
                    <Link href="/admin/projects/create" className="pill mt-4 bg-hot text-white">
                        Create the first one
                    </Link>
                </div>
            ) : (
                <ol className="card-hard divide-y-2 divide-ink overflow-hidden rounded-lg bg-paper">
                    {projects.map((project, index) => (
                        <li key={project.id} className="flex flex-wrap items-center gap-4 p-3 sm:flex-nowrap">
                            <MoveButtons
                                url={`/admin/projects/${project.slug}/position`}
                                label={project.title}
                                first={index === 0}
                                last={index === projects.length - 1}
                            />

                            <div className="h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 border-ink bg-night">
                                {project.thumbnail_url && (
                                    <img
                                        src={project.thumbnail_url}
                                        alt=""
                                        className="h-full w-full object-cover object-top"
                                    />
                                )}
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="flex items-center gap-2 font-semibold">
                                    {project.is_featured && (
                                        <Star size={15} className="shrink-0 fill-hot text-hot" aria-label="Featured" />
                                    )}
                                    <Link
                                        href={`/admin/projects/${project.slug}/edit`}
                                        className="truncate hover:text-hot"
                                    >
                                        {project.title}
                                    </Link>
                                </p>
                                <p className="truncate text-[0.875rem] text-mid">
                                    {project.category} · /projects/{project.slug}
                                </p>
                            </div>

                            <StateBadge state={project.status} />

                            <div className="flex gap-1">
                                {project.status === 'published' && (
                                    <a
                                        href={`/projects/${project.slug}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`View ${project.title} on the site`}
                                        className="grid size-9 place-items-center rounded-full hover:bg-grey"
                                    >
                                        <ExternalLink size={16} />
                                    </a>
                                )}
                                <Link
                                    href={`/admin/projects/${project.slug}/edit`}
                                    aria-label={`Edit ${project.title}`}
                                    className="grid size-9 place-items-center rounded-full hover:bg-grey"
                                >
                                    <Pencil size={16} />
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => destroy(project)}
                                    aria-label={`Delete ${project.title}`}
                                    className="grid size-9 cursor-pointer place-items-center rounded-full text-hot hover:bg-hot hover:text-white"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </li>
                    ))}
                </ol>
            )}
        </AdminLayout>
    );
}
