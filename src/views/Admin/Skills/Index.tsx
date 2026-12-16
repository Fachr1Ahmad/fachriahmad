'use client';

import { Link } from '@/lib/inertia';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { MoveButtons, confirmDelete } from '@/components/admin/ListControls';
import { CATEGORIES, skillIcon } from '@/components/Skills';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { Skill } from '@/types';

export default function SkillsIndex({ skills }: { skills: Skill[] }) {
    return (
        <AdminLayout
            title="Skills"
            actions={
                <Link href="/admin/skills/create" className="pill h-10 bg-hot px-4 text-white">
                    <Plus size={16} aria-hidden /> New skill
                </Link>
            }
        >
            <div className="grid gap-6 lg:grid-cols-2">
                {CATEGORIES.map((category) => {
                    const lane = skills.filter((skill) => skill.category === category.key);
                    return (
                        <section
                            key={category.key}
                            aria-labelledby={`lane-${category.key}`}
                            className="card-hard rounded-lg bg-paper p-5"
                        >
                            <h2 id={`lane-${category.key}`} className="caps text-h3">
                                {category.label}
                            </h2>
                            {lane.length === 0 ? (
                                <p className="mt-3 text-mid">No skills in this lane — it is hidden on the site.</p>
                            ) : (
                                <ol className="mt-4 border-t-[3px] border-ink">
                                    {lane.map((skill, index) => {
                                        const Icon = skillIcon(skill.name);
                                        return (
                                            <li
                                                key={skill.id}
                                                className="flex items-center gap-3 border-b border-line py-2"
                                            >
                                                <MoveButtons
                                                    url={`/admin/skills/${skill.id}/position`}
                                                    label={skill.name}
                                                    first={index === 0}
                                                    last={index === lane.length - 1}
                                                />
                                                <Icon size={18} className="shrink-0 text-hot" aria-hidden />
                                                <div className="min-w-0 flex-1">
                                                    <Link
                                                        href={`/admin/skills/${skill.id}/edit`}
                                                        className="block truncate font-semibold hover:text-hot"
                                                    >
                                                        {skill.name}
                                                    </Link>
                                                    {skill.note && (
                                                        <p className="truncate text-[0.8125rem] text-mid">
                                                            {skill.note}
                                                        </p>
                                                    )}
                                                </div>
                                                <span
                                                    className="text-[0.8125rem] font-semibold tabular-nums"
                                                    aria-label={`Level ${skill.level} of 5`}
                                                >
                                                    {skill.level}/5
                                                </span>
                                                <Link
                                                    href={`/admin/skills/${skill.id}/edit`}
                                                    aria-label={`Edit ${skill.name}`}
                                                    className="grid size-8 place-items-center rounded-full hover:bg-grey"
                                                >
                                                    <Pencil size={15} />
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        confirmDelete(`/admin/skills/${skill.id}`, skill.name, {
                                                            preserveScroll: true,
                                                        })
                                                    }
                                                    aria-label={`Delete ${skill.name}`}
                                                    className="grid size-8 cursor-pointer place-items-center rounded-full text-hot hover:bg-hot hover:text-white"
                                                >
                                                    <Trash2 size={15} />
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ol>
                            )}
                        </section>
                    );
                })}
            </div>
        </AdminLayout>
    );
}
