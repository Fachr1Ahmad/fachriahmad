'use client';

/**
 * The slice of Inertia's React API the views were written against (Link, router, useForm, Form, usePage),
 * re-implemented on the Next.js router. Mutations go to the Route Handler under `/api` + the same path, which
 * answers `{ redirect?, status? }`, or 422 with field errors.
 */

import NextLink from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
    createContext,
    useCallback,
    useContext,
    useRef,
    useState,
    useSyncExternalStore,
    type ComponentProps,
    type FormEvent,
    type ReactNode,
} from 'react';

import type { SharedProps } from '@/types';

type Method = 'get' | 'post' | 'put' | 'patch' | 'delete';
type Errors = Record<string, string>;

interface VisitOptions {
    method?: Method;
    data?: Record<string, unknown>;
    preserveScroll?: boolean;
    preserveState?: boolean;
    forceFormData?: boolean;
    onStart?: () => void;
    onSuccess?: () => void;
    onError?: (errors: Errors) => void;
    onFinish?: () => void;
}

type AppRouter = ReturnType<typeof useRouter>;

let appRouter: AppRouter | null = null;

// The flash message survives the client-side navigation that follows a mutation, like a session flash.
let flash: string | null = null;
const flashListeners = new Set<() => void>();

function setFlash(value: string | null) {
    if (flash === value) return;
    flash = value;
    flashListeners.forEach((listener) => listener());
}

function useFlash() {
    return useSyncExternalStore(
        (listener) => {
            flashListeners.add(listener);
            return () => flashListeners.delete(listener);
        },
        () => flash,
        () => null,
    );
}

function navigator(): AppRouter {
    if (!appRouter) throw new Error('The router is not ready yet: render the page inside <PageProvider>.');
    return appRouter;
}

function currentPath() {
    return window.location.pathname;
}

async function visit(url: string, options: VisitOptions = {}): Promise<void> {
    const method = options.method ?? 'get';
    const scroll = !options.preserveScroll;

    setFlash(null);

    if (method === 'get') {
        navigator().push(url, { scroll });
        return;
    }

    options.onStart?.();

    try {
        const response = await fetch(`/api${url}`, {
            method: method.toUpperCase(),
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(options.data ?? {}),
        });

        if (response.status === 401) {
            window.location.assign('/admin/login');
            return;
        }

        const body = await response.json().catch(() => ({}));

        if (response.status === 422) {
            options.onError?.(body.errors ?? {});
            return;
        }

        if (!response.ok) {
            const message = body.message ?? 'Something went wrong. Please try again.';
            window.alert(message);
            options.onError?.({});
            return;
        }

        setFlash(body.status ?? null);

        if (body.redirect && body.redirect !== currentPath()) {
            navigator().push(body.redirect, { scroll });
        } else {
            navigator().refresh();
        }

        options.onSuccess?.();
    } catch {
        window.alert('The request failed. Check your connection and try again.');
        options.onError?.({});
    } finally {
        options.onFinish?.();
    }
}

type ShortVisit = Omit<VisitOptions, 'method' | 'data'>;

export const router = {
    visit,
    get: (url: string, options: ShortVisit = {}) => visit(url, { ...options, method: 'get' }),
    post: (url: string, data: Record<string, unknown> = {}, options: ShortVisit = {}) =>
        visit(url, { ...options, method: 'post', data }),
    put: (url: string, data: Record<string, unknown> = {}, options: ShortVisit = {}) =>
        visit(url, { ...options, method: 'put', data }),
    patch: (url: string, data: Record<string, unknown> = {}, options: ShortVisit = {}) =>
        visit(url, { ...options, method: 'patch', data }),
    delete: (url: string, options: ShortVisit = {}) => visit(url, { ...options, method: 'delete' }),
    reload: () => navigator().refresh(),
};

const PageContext = createContext<Omit<SharedProps, 'status'> | null>(null);

/** Rendered by every page with the shared props the server computed for this request. */
export function PageProvider({ shared, children }: { shared: Omit<SharedProps, 'status'>; children: ReactNode }) {
    appRouter = useRouter();
    return <PageContext.Provider value={shared}>{children}</PageContext.Provider>;
}

export function usePage<P extends object = SharedProps>(): { url: string; props: P } {
    const shared = useContext(PageContext);
    const pathname = usePathname();
    const search = useSearchParams().toString();
    const status = useFlash();

    return {
        url: search ? `${pathname}?${search}` : pathname,
        props: { ...shared, status } as unknown as P,
    };
}

type LinkProps = Omit<ComponentProps<'a'>, 'href'> & {
    href: string;
    method?: Method;
    as?: 'a' | 'button';
    data?: Record<string, unknown>;
    preserveScroll?: boolean;
    preserveState?: boolean;
    prefetch?: boolean;
    replace?: boolean;
};

export function Link({ href, method = 'get', as, data, preserveScroll, preserveState, onClick, ...rest }: LinkProps) {
    if (method !== 'get' || as === 'button') {
        const { className, children, title, id } = rest;
        return (
            <button
                type="button"
                id={id}
                title={title}
                className={className}
                aria-label={rest['aria-label']}
                onClick={() => void visit(href, { method, data, preserveScroll, preserveState })}
            >
                {children}
            </button>
        );
    }

    return (
        <NextLink
            href={href}
            scroll={!preserveScroll}
            onClick={(event) => {
                setFlash(null);
                onClick?.(event);
            }}
            {...rest}
        />
    );
}

type SetData<T> = {
    <K extends keyof T>(key: K, value: T[K]): void;
    (values: T | ((previous: T) => T)): void;
};

export function useForm<T extends Record<string, unknown>>(initial: T) {
    const defaults = useRef(initial);
    const [data, setValues] = useState<T>(initial);
    const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
    const [processing, setProcessing] = useState(false);

    const setData = useCallback(((keyOrValues: keyof T | T | ((previous: T) => T), value?: unknown) => {
        if (typeof keyOrValues === 'string') {
            setValues((previous) => ({ ...previous, [keyOrValues]: value }));
        } else {
            setValues(keyOrValues as T | ((previous: T) => T));
        }
    }) as SetData<T>, []);

    const submit = (method: Method, url: string, options: ShortVisit = {}) =>
        visit(url, {
            ...options,
            method,
            data,
            onStart: () => {
                setProcessing(true);
                options.onStart?.();
            },
            onSuccess: () => {
                setErrors({});
                options.onSuccess?.();
            },
            onError: (received) => {
                setErrors(received as Partial<Record<keyof T, string>>);
                options.onError?.(received);
            },
            onFinish: () => {
                setProcessing(false);
                options.onFinish?.();
            },
        });

    return {
        data,
        setData,
        errors,
        processing,
        setError: (field: keyof T, message: string) => setErrors((previous) => ({ ...previous, [field]: message })),
        clearErrors: (...fields: (keyof T)[]) =>
            setErrors((previous) => {
                if (fields.length === 0) return {};
                const next = { ...previous };
                fields.forEach((field) => delete next[field]);
                return next;
            }),
        reset: (...fields: (keyof T)[]) =>
            setValues((previous) => {
                if (fields.length === 0) return defaults.current;
                const next = { ...previous };
                fields.forEach((field) => (next[field] = defaults.current[field]));
                return next;
            }),
        get: (url: string, options?: ShortVisit) => submit('get', url, options),
        post: (url: string, options?: ShortVisit) => submit('post', url, options),
        put: (url: string, options?: ShortVisit) => submit('put', url, options),
        patch: (url: string, options?: ShortVisit) => submit('patch', url, options),
        delete: (url: string, options?: ShortVisit) => submit('delete', url, options),
    };
}

interface FormProps extends Omit<ComponentProps<'form'>, 'action' | 'method' | 'children' | 'onError'> {
    action: string;
    method?: Method;
    resetOnError?: string[];
    children: (state: { errors: Errors; processing: boolean }) => ReactNode;
}

/** An uncontrolled form: reads its own fields on submit, like Inertia's `<Form>`. */
export function Form({ action, method = 'post', resetOnError = [], children, ...rest }: FormProps) {
    const [errors, setErrors] = useState<Errors>({});
    const [processing, setProcessing] = useState(false);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;

        const data: Record<string, unknown> = {};
        new FormData(form).forEach((value, key) => {
            const field = form.elements.namedItem(key);
            data[key] = field instanceof HTMLInputElement && field.type === 'checkbox' ? true : value;
        });

        void visit(action, {
            method,
            data,
            onStart: () => setProcessing(true),
            onSuccess: () => setErrors({}),
            onError: (received) => {
                setErrors(received);
                resetOnError.forEach((name) => {
                    const field = form.elements.namedItem(name);
                    if (field instanceof HTMLInputElement) field.value = '';
                });
            },
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <form {...rest} onSubmit={submit}>
            {children({ errors, processing })}
        </form>
    );
}
