'use client';

import { Link } from '@/lib/inertia';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { MoveButtons, confirmDelete } from '@/components/admin/ListControls';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { ExperienceItem } from '@/types';

export default function ExperiencesIndex({ experiences }: { experiences: ExperienceItem[] }) {
    return (
        <AdminLayout
            title="Experiences"
            actions={
                <Link href="/admin/experiences/create" className="pill h-10 bg-hot px-4 text-white">
                    <Plus size={16} aria-hidden /> New experience
                </Link>
            }
        >
            <p className="mb-5 text-mid">The order here is the order of the timeline on the site.</p>
            {experiences.length === 0 ? (
                <p className="text-mid">No experiences yet.</p>
            ) : (
                <ol className="card-hard divide-y-2 divide-ink overflow-hidden rounded-lg bg-paper">
                    {experiences.map((experience, index) => (
                        <li key={experience.id} className="flex items-center gap-4 p-3">
                            <MoveButtons
                                url={`/admin/experiences/${experience.id}/position`}
                                label={experience.organization}
                                first={index === 0}
                                last={index === experiences.length - 1}
                            />
                            <div className="min-w-0 flex-1">
                                <Link
                                    href={`/admin/experiences/${experience.id}/edit`}
                                    className="block truncate font-semibold hover:text-hot"
                                >
                                    {experience.organization}
                                </Link>
                                <p className="truncate text-[0.875rem] text-mid">
                                    {experience.role} · {experience.period}
                                </p>
                            </div>
                            {experience.is_current && (
                                <span className="rounded-full bg-hot px-3 py-1 text-[0.75rem] font-bold tracking-wide text-white uppercase">
                                    Current
                                </span>
                            )}
                            <Link
                                href={`/admin/experiences/${experience.id}/edit`}
                                aria-label={`Edit ${experience.organization}`}
                                className="grid size-9 place-items-center rounded-full hover:bg-grey"
                            >
                                <Pencil size={16} />
                            </Link>
                            <button
                                type="button"
                                onClick={() =>
                                    confirmDelete(
                                        `/admin/experiences/${experience.id}`,
                                        `${experience.role} at ${experience.organization}`,
                                        { preserveScroll: true },
                                    )
                                }
                                aria-label={`Delete ${experience.organization}`}
                                className="grid size-9 cursor-pointer place-items-center rounded-full text-hot hover:bg-hot hover:text-white"
                            >
                                <Trash2 size={16} />
                            </button>
                        </li>
                    ))}
                </ol>
            )}
        </AdminLayout>
    );
}
