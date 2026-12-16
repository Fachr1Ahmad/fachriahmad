'use client';

import type { FormEvent } from 'react';
import { Link, useForm } from '@/lib/inertia';
import { ArrowLeft } from 'lucide-react';
import { Field } from '@/components/admin/Field';
import { CATEGORIES } from '@/components/Skills';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { Skill, SkillCategory } from '@/types';

export default function SkillForm({ skill }: { skill: Skill | null }) {
    const editing = skill !== null;
    const form = useForm({
        name: skill?.name ?? '',
        category: skill?.category ?? ('data' as SkillCategory),
        note: skill?.note ?? '',
        level: skill?.level ?? 3,
    });
    const { data, setData, errors, processing } = form;

    const submit = (event: FormEvent) => {
        event.preventDefault();
        if (editing) {
            form.put(`/admin/skills/${skill.id}`);
        } else {
            form.post('/admin/skills');
        }
    };

    return (
        <AdminLayout
            title={editing ? 'Edit skill' : 'New skill'}
            actions={
                <Link href="/admin/skills" className="pill pill-outline h-10 px-4">
                    <ArrowLeft size={16} aria-hidden /> All skills
                </Link>
            }
        >
            <form onSubmit={submit} className="card-hard max-w-xl space-y-5 rounded-lg bg-paper p-5 md:p-6" noValidate>
                <Field id="name" label="Name" error={errors.name}>
                    <input
                        id="name"
                        value={data.name}
                        onChange={(event) => setData('name', event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className="field-input"
                    />
                </Field>
                <Field id="category" label="Lane" error={errors.category}>
                    <select
                        id="category"
                        value={data.category}
                        onChange={(event) => setData('category', event.target.value as SkillCategory)}
                        className="field-input"
                    >
                        {CATEGORIES.map((category) => (
                            <option key={category.key} value={category.key}>
                                {category.label}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field
                    id="note"
                    label="Note"
                    error={errors.note}
                    hint="Short detail under the name, e.g. “Power Query, VBA”."
                >
                    <input
                        id="note"
                        value={data.note}
                        onChange={(event) => setData('note', event.target.value)}
                        className="field-input"
                    />
                </Field>
                <Field id="level" label={`Level: ${data.level} of 5`} error={errors.level}>
                    <input
                        id="level"
                        type="range"
                        min={1}
                        max={5}
                        step={1}
                        value={data.level}
                        onChange={(event) => setData('level', Number(event.target.value))}
                        className="mt-3 w-full accent-hot"
                    />
                </Field>
                <button
                    type="submit"
                    disabled={processing}
                    className="pill h-12 cursor-pointer bg-hot px-8 text-white disabled:opacity-60"
                >
                    {processing ? 'Saving…' : editing ? 'Save changes' : 'Add skill'}
                </button>
            </form>
        </AdminLayout>
    );
}
