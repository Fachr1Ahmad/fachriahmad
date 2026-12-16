'use client';

import type { ChangeEvent, FormEvent } from 'react';
import { Link, useForm } from '@/lib/inertia';
import { ArrowLeft } from 'lucide-react';
import { Field } from '@/components/admin/Field';
import { MarkdownEditor } from '@/components/admin/MarkdownEditor';
import { AdminLayout } from '@/layouts/AdminLayout';

interface EditableExperience {
    id: number;
    role: string;
    organization: string;
    location: string | null;
    start_date: string;
    end_date: string | null;
    description: string;
}

export default function ExperienceForm({ experience }: { experience: EditableExperience | null }) {
    const editing = experience !== null;
    const form = useForm({
        role: experience?.role ?? '',
        organization: experience?.organization ?? '',
        location: experience?.location ?? '',
        start_date: experience?.start_date ?? '',
        end_date: experience?.end_date ?? '',
        description: experience?.description ?? '- ',
    });
    const { data, setData, errors, processing } = form;
    const current = !data.end_date;

    const submit = (event: FormEvent) => {
        event.preventDefault();
        if (editing) {
            form.put(`/admin/experiences/${experience.id}`);
        } else {
            form.post('/admin/experiences');
        }
    };

    const input = (field: 'role' | 'organization' | 'location') => ({
        id: field,
        value: data[field],
        onChange: (event: ChangeEvent<HTMLInputElement>) => setData(field, event.target.value),
        'aria-invalid': Boolean(errors[field]),
        'aria-describedby': errors[field] ? `${field}-error` : undefined,
        className: 'field-input',
    });

    return (
        <AdminLayout
            title={editing ? 'Edit experience' : 'New experience'}
            actions={
                <Link href="/admin/experiences" className="pill pill-outline h-10 px-4">
                    <ArrowLeft size={16} aria-hidden /> All experiences
                </Link>
            }
        >
            <form onSubmit={submit} className="card-hard max-w-3xl space-y-5 rounded-lg bg-paper p-5 md:p-6" noValidate>
                <div className="grid gap-5 md:grid-cols-2">
                    <Field id="role" label="Role" error={errors.role}>
                        <input {...input('role')} />
                    </Field>
                    <Field id="organization" label="Organization" error={errors.organization}>
                        <input {...input('organization')} />
                    </Field>
                </div>
                <Field id="location" label="Location" error={errors.location}>
                    <input {...input('location')} />
                </Field>
                <div className="grid gap-5 md:grid-cols-2">
                    <Field id="start_date" label="Start date" error={errors.start_date}>
                        <input
                            id="start_date"
                            type="date"
                            value={data.start_date}
                            onChange={(event) => setData('start_date', event.target.value)}
                            aria-invalid={Boolean(errors.start_date)}
                            className="field-input"
                        />
                    </Field>
                    <Field
                        id="end_date"
                        label="End date"
                        error={errors.end_date}
                        hint={current ? 'Empty = still here.' : undefined}
                    >
                        <input
                            id="end_date"
                            type="date"
                            value={data.end_date}
                            min={data.start_date || undefined}
                            onChange={(event) => setData('end_date', event.target.value)}
                            aria-invalid={Boolean(errors.end_date)}
                            className="field-input"
                        />
                    </Field>
                </div>
                {!current && (
                    <button
                        type="button"
                        onClick={() => setData('end_date', '')}
                        className="pill pill-outline h-9 cursor-pointer px-3 text-[0.875rem]"
                    >
                        I still work here
                    </button>
                )}
                <Field
                    id="description"
                    label="Description"
                    error={errors.description}
                    hint="Markdown. A bullet list works best."
                >
                    <MarkdownEditor
                        id="description"
                        value={data.description}
                        onChange={(value) => setData('description', value)}
                        invalid={Boolean(errors.description)}
                        rows={8}
                    />
                </Field>
                <button
                    type="submit"
                    disabled={processing}
                    className="pill h-12 cursor-pointer bg-hot px-8 text-white disabled:opacity-60"
                >
                    {processing ? 'Saving…' : editing ? 'Save changes' : 'Add experience'}
                </button>
            </form>
        </AdminLayout>
    );
}
