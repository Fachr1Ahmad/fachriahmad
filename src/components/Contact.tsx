'use client';

import { ArrowUpRight, CircleAlert, Loader2, Mail } from 'lucide-react';
import { useState } from 'react';

import { contactIntro, profile } from '@/data/content';
import { useForm } from '@/lib/inertia';

import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { Section } from './Section';

const cards = [
    { label: 'GitHub', handle: 'Fachr1Ahmad', href: profile.links.github, Icon: GithubIcon, external: true },
    { label: 'LinkedIn', handle: 'in/fachriahmad', href: profile.links.linkedin, Icon: LinkedinIcon, external: true },
    { label: 'Email', handle: profile.links.email, href: `mailto:${profile.links.email}`, Icon: Mail, external: false },
];

type Field = 'name' | 'email' | 'body';

export function Contact() {
    return (
        <Section section="contact" tone="alt">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-gutter">
                <Reveal className="lg:col-span-5">
                    <p className="text-large text-muted">{contactIntro}</p>
                    <ul className="mt-10 space-y-3">
                        {cards.map(({ label, handle, href, Icon, external }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="card group flex min-h-touch items-center gap-4 p-5 transition-colors duration-300 hover:border-fg"
                                >
                                    <Icon
                                        size={22}
                                        aria-hidden
                                        className="shrink-0 text-muted transition-colors duration-300 group-hover:text-fg"
                                    />
                                    <span className="min-w-0 flex-1">
                                        <span className="section-label block">{label}</span>
                                        <span className="mt-1 block truncate text-body font-bold text-fg">
                                            {handle}
                                        </span>
                                    </span>
                                    <ArrowUpRight
                                        size={20}
                                        aria-hidden
                                        className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg motion-reduce:transform-none"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                <Reveal className="lg:col-span-7 lg:pl-12">
                    <ContactForm />
                </Reveal>
            </div>
        </Section>
    );
}

// Posts to /api/messages: the message lands in the admin inbox.
function ContactForm() {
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
        onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setData(field, event.target.value),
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
        <form onSubmit={submit} className="card p-6 md:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="contact-name" className="section-label">
                        Name
                    </label>
                    <input type="text" autoComplete="name" {...fieldProps('name')} />
                    {error('name')}
                </div>
                <div>
                    <label htmlFor="contact-email" className="section-label">
                        Email
                    </label>
                    <input type="email" autoComplete="email" {...fieldProps('email')} />
                    {error('email')}
                </div>
            </div>
            <div className="mt-6">
                <label htmlFor="contact-body" className="section-label">
                    Message
                </label>
                <textarea rows={6} minLength={10} {...fieldProps('body')} className="field resize-y" />
                {error('body')}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
                <button type="submit" disabled={processing} className="btn-primary">
                    Send message
                    {processing ? (
                        <Loader2 size={18} className="animate-spin" aria-hidden />
                    ) : (
                        <ArrowUpRight size={18} aria-hidden />
                    )}
                </button>
                <p className="text-small text-muted" role="status" aria-live="polite">
                    {sent ? 'Message sent. Thank you! I’ll reply by email.' : ''}
                </p>
            </div>
        </form>
    );
}
