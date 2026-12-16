'use client';

import { Form } from '@/lib/inertia';

export default function Login() {
    return (
        <main className="grid min-h-screen place-items-center bg-grey/40 px-5 py-12">
            <div className="w-full max-w-sm">
                <p className="caps text-center text-[1.5rem] leading-none">
                    <span className="text-hot">///</span> Fachri CMS
                </p>

                <Form
                    action="/admin/login"
                    method="post"
                    resetOnError={['password']}
                    className="card-hard mt-8 space-y-5 rounded-lg bg-paper p-6 md:p-8"
                >
                    {({ errors, processing }) => (
                        <>
                            <h1 className="caps text-h3">Sign in</h1>

                            <div>
                                <label htmlFor="email" className="text-[0.875rem] font-semibold">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="username"
                                    required
                                    autoFocus
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? 'email-error' : undefined}
                                    className="mt-1.5 h-11 w-full rounded-lg border-2 border-ink bg-paper px-3 outline-none focus:shadow-[4px_4px_0_0_var(--color-hot)]"
                                />
                                {errors.email && (
                                    <p id="email-error" className="mt-1.5 text-[0.875rem] font-semibold text-hot">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="password" className="text-[0.875rem] font-semibold">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    aria-invalid={Boolean(errors.password)}
                                    aria-describedby={errors.password ? 'password-error' : undefined}
                                    className="mt-1.5 h-11 w-full rounded-lg border-2 border-ink bg-paper px-3 outline-none focus:shadow-[4px_4px_0_0_var(--color-hot)]"
                                />
                                {errors.password && (
                                    <p id="password-error" className="mt-1.5 text-[0.875rem] font-semibold text-hot">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <label className="flex items-center gap-2 text-[0.9375rem]">
                                <input type="checkbox" name="remember" className="size-4 accent-hot" />
                                Keep me signed in
                            </label>

                            <button
                                type="submit"
                                disabled={processing}
                                className="pill h-12 w-full cursor-pointer bg-hot text-white disabled:opacity-60"
                            >
                                {processing ? 'Signing in…' : 'Sign in'}
                            </button>
                        </>
                    )}
                </Form>
            </div>
        </main>
    );
}
