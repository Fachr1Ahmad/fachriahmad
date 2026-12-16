import 'server-only';

import type { z } from 'zod';

import { ValidationError, parse } from './validation';

export class HttpError extends Error {
    constructor(
        public readonly status: number,
        message: string,
    ) {
        super(message);
    }
}

export const notFound = () => new HttpError(404, 'Not Found');

/** What the client navigates to after a mutation; no `redirect` means "stay and refresh". */
export interface Outcome {
    redirect?: string;
    status?: string;
}

export function done(outcome: Outcome = {}): Response {
    return Response.json(outcome);
}

export async function input<T extends z.ZodType>(request: Request, schema: T): Promise<z.output<T>> {
    const body = await request.json().catch(() => ({}));
    return parse(schema, body);
}

type Handler<P> = (request: Request, context: { params: Promise<P> }) => Promise<Response>;

/** Turns validation and HTTP errors into the JSON the client-side form helpers understand. */
export function route<P = Record<string, never>>(handler: Handler<P>): Handler<P> {
    return async (request, context) => {
        try {
            return await handler(request, context);
        } catch (error) {
            if (error instanceof ValidationError) {
                return Response.json({ message: error.message, errors: error.errors }, { status: 422 });
            }
            if (error instanceof HttpError) {
                return Response.json({ message: error.message }, { status: error.status });
            }
            throw error;
        }
    };
}

export function clientIp(request: Request): string {
    const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    return forwarded || request.headers.get('x-real-ip') || '127.0.0.1';
}

export function positiveId(value: string): number {
    const id = Number(value);
    if (!Number.isSafeInteger(id) || id < 1) throw notFound();
    return id;
}
