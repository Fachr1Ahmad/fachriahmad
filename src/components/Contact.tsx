'use client';

import { ArrowUpRight, CircleAlert, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react';
import { useState } from 'react';

import { contactIntro, profile } from '@/data/content';
import { useForm } from '@/lib/inertia';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const cards = [
    { label: 'GitHub', handle: 'Fachr1Ahmad', href: profile.links.github, Icon: Github, external: true },
    { label: 'LinkedIn', handle: 'in/fachriahmad', href: profile.links.linkedin, Icon: Linkedin, external: true },
    { label: 'Email', handle: profile.links.email, href: `mailto:${profile.links.email}`, Icon: Mail, external: false },
];

type Field = 'name' | 'email' | 'body';

export function Contact() {
    const [sent, setSent] = useState(false);
    const form = useForm({ name: '', email: '', body: '' });
    const { data, setData, errors, processing } = form;

    function submit(event: React.FormEvent) {
        event.preventDefault();
        setSent(false);
        form.post('/messages', {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                setSent(true);
            },
        });
    }

    const fieldProps = (field: Field) => ({
        id: `contact-${field}`,
        name: field,
        value: data[field],
        onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setData(field, event.target.value),
        required: true,
        disabled: processing,
        'aria-invalid': errors[field] ? true : undefined,
        'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
        className: 'field',
    });

    const error = (field: Field) =>
        errors[field] && (
            <p id={`contact-${field}-error`} className="mt-2 flex items-start gap-2 text-small font-medium text-fg">
                <CircleAlert size={16} className="mt-0.5 shrink-0" aria-hidden />
                {errors[field]}
            </p>
        );

    return (
        <section id="contact" aria-labelledby="contact-title" className="container-page">
            <SectionHeader id="contact-title" index="06" label="Contact" title="Contact" />
            <Reveal>
                <p className="mt-6 max-w-prose text-large text-muted">{contactIntro}</p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
                <Reveal className="md:col-span-5">
                    <ul className="flex flex-col gap-4">
                        {cards.map(({ label, handle, href, Icon, external }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="card flex items-center gap-4 p-6 transition-colors duration-200 hover:border-muted"
                                >
                                    <span className="icon-btn">
                                        <Icon size={20} aria-hidden />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="section-label block">{label}</span>
                                        <span className="mt-1 block truncate text-fg">{handle}</span>
                                    </span>
                                    <ArrowUpRight size={20} className="shrink-0 text-muted" aria-hidden />
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                <Reveal className="md:col-span-7">
                    <form onSubmit={submit} className="card flex flex-col gap-6 p-6">
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            <div>
                                <label htmlFor="contact-name" className="block text-small font-medium">
                                    Name
                                </label>
                                <input type="text" autoComplete="name" {...fieldProps('name')} />
                                {error('name')}
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="block text-small font-medium">
                                    Email
                                </label>
                                <input type="email" autoComplete="email" {...fieldProps('email')} />
                                {error('email')}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="contact-body" className="block text-small font-medium">
                                Message
                            </label>
                            <textarea rows={5} minLength={10} {...fieldProps('body')} className="field resize-y" />
                            {error('body')}
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                            <button type="submit" disabled={processing} className="btn-primary">
                                {processing ? (
                                    <Loader2 size={20} className="animate-spin" aria-hidden />
                                ) : (
                                    <Send size={20} aria-hidden />
                                )}
                                Send message
                            </button>
                            <p className="text-small text-muted" role="status" aria-live="polite">
                                {sent ? 'Message sent — thank you! I’ll reply by email.' : ''}
                            </p>
                        </div>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}
