import { notFound } from 'next/navigation';

/** A route's numeric `[id]`, or the 404 page for anything that can't be one. */
export function routeId(value: string): number {
    const id = Number(value);
    if (!Number.isSafeInteger(id) || id < 1) notFound();
    return id;
}
