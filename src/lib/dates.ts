const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Editors type local times in the CMS; they are stored in UTC. Jakarta has no daylight saving. */
const EDITOR_OFFSET = '+07:00';
const EDITOR_OFFSET_MS = 7 * 60 * 60 * 1000;
export const LOCAL_INPUT_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

/** `2026-07-01` → `Jul 2026` */
export function monthYear(isoDate: string): string {
    const [year, month] = isoDate.split('-');
    return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** → `7 Dec 2026` */
export function dayMonthYear(at: Date): string {
    return `${at.getUTCDate()} ${MONTHS[at.getUTCMonth()]} ${at.getUTCFullYear()}`;
}

/** `2026-12-16T09:30` typed in Jakarta → the moment it names. */
export function parseLocalTime(value: string | null | undefined): Date | null {
    if (!value) return null;
    const at = new Date(`${value}:00${EDITOR_OFFSET}`);
    return Number.isNaN(at.getTime()) ? null : at;
}

/** The inverse of {@link parseLocalTime}, for a `datetime-local` input. */
export function formatLocalTime(at: Date | null): string | null {
    if (!at) return null;
    return new Date(at.getTime() + EDITOR_OFFSET_MS).toISOString().slice(0, 16);
}

export function iso(at: Date): string;
export function iso(at: Date | null): string | null;
export function iso(at: Date | null): string | null {
    return at ? at.toISOString() : null;
}
