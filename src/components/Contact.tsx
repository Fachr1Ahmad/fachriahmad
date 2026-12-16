'use client';

import { useState } from 'react';
import { useForm } from '@/lib/inertia';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { MaskHeading, Reveal } from './Reveal';
import { contactLinks } from './socials';

const fieldClass =
    'w-full rounded-lg border-2 border-ink bg-paper px-5 py-4 text-ink placeholder:text-mid outline-none ring-0 transition-shadow duration-300 focus:shadow-[4px_4px_0_0_var(--color-hot)] disabled:opacity-50';

export function Contact() {
    const [submitted, setSubmitted] = useState(false);
    const form = useForm({ name: '', email: '', body: '' });
    const { data, setData, errors, processing: loading } = form;
    const fieldErrors = [errors.name, errors.email, errors.body].filter(Boolean);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/messages', {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                setSubmitted(true);
                setTimeout(() => setSubmitted(false), 5000);
            },
        });
    };

    return (
        <section id="contact" aria-labelledby="contact-title" className="gutter relative bg-paper section-y">
            <div className="text-center">
                <Reveal>
                    <span className="eyebrow text-hot">
                        <span className="size-2 rounded-full bg-hot" /> Get in touch
                    </span>
                </Reveal>
                <MaskHeading
                    id="contact-title"
                    lines={['See You', 'in the Inbox']}
                    className="caps mt-4 text-display"
                />
                <Reveal delay={0.1}>
                    <p className="text-lead mx-auto mt-6 max-w-[30rem] text-mid">
                        Questions, feedback or just saying hello — send a note and I'll get back to you.
                    </p>
                </Reveal>
            </div>

            <div className="mx-auto mt-16 grid max-w-6xl gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
                <Reveal>
                    <ul className="border-t border-line">
                        {contactLinks.map((l) => (
                            <li key={l.label} className="border-b border-line">
                                <a
                                    href={l.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-4 py-5"
                                >
                                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-grey transition-colors duration-300 group-hover:bg-hot group-hover:text-white">
                                        <l.icon size={18} />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-semibold">{l.label}</span>
                                        <span className="block truncate text-[0.9375rem] text-mid">{l.handle}</span>
                                    </span>
                                    <ArrowUpRight
                                        size={18}
                                        className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 text-[0.9375rem] text-mid">Based in Central Jakarta, Indonesia.</p>
                </Reveal>

                <Reveal delay={0.1}>
                    {submitted && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="card-hard mb-4 flex items-center gap-3 rounded-lg bg-ink px-5 py-4 text-paper"
                        >
                            <CheckCircle2 size={18} className="text-hot" />
                            <p className="font-semibold">Message sent — thank you!</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
                        <label className="sr-only" htmlFor="c-name">
                            Your name
                        </label>
                        <input
                            id="c-name"
                            type="text"
                            placeholder="Your name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            aria-invalid={!!errors.name}
                            required
                            disabled={loading}
                            className={fieldClass}
                        />
                        <label className="sr-only" htmlFor="c-email">
                            Your email
                        </label>
                        <input
                            id="c-email"
                            type="email"
                            placeholder="Your email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            aria-invalid={!!errors.email}
                            required
                            disabled={loading}
                            className={fieldClass}
                        />
                        <label className="sr-only" htmlFor="c-msg">
                            Your message
                        </label>
                        <textarea
                            id="c-msg"
                            placeholder="Your message"
                            rows={6}
                            value={data.body}
                            onChange={(e) => setData('body', e.target.value)}
                            aria-invalid={!!errors.body}
                            required
                            disabled={loading}
                            className={`${fieldClass} resize-none sm:col-span-2`}
                        />
                        {fieldErrors.length > 0 && (
                            <ul
                                role="alert"
                                className="space-y-1 text-[0.9375rem] font-semibold text-hot sm:col-span-2"
                            >
                                {fieldErrors.map((error) => (
                                    <li key={error}>{error}</li>
                                ))}
                            </ul>
                        )}
                        <button
                            type="submit"
                            disabled={loading}
                            className="pill h-14 bg-hot text-white hover:bg-ink hover:text-paper disabled:opacity-60 sm:col-span-2"
                        >
                            {loading ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <>
                                    Send Message <ArrowUpRight size={16} />
                                </>
                            )}
                        </button>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}
