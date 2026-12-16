import { z } from 'zod';

import { LOCAL_INPUT_PATTERN } from './dates';
import { SLUG_PATTERN } from './slug';

/** Field errors keyed like the forms expect: `title`, or `tech_stack.2` for list items. */
export type FieldErrors = Record<string, string>;

export class ValidationError extends Error {
    constructor(public readonly errors: FieldErrors) {
        super('The given data was invalid.');
    }
}

export function invalid(errors: FieldErrors): never {
    throw new ValidationError(errors);
}

export function parse<T extends z.ZodType>(schema: T, input: unknown): z.output<T> {
    const result = schema.safeParse(input);
    if (result.success) return result.data;

    const errors: FieldErrors = {};
    for (const issue of result.error.issues) {
        const key = issue.path.join('.');
        errors[key] ??= issue.message;
    }
    throw new ValidationError(errors);
}

const blankToNull = (value: unknown) =>
    value === undefined || value === null || (typeof value === 'string' && value.trim() === '') ? null : value;

const required = (label: string) => `The ${label} field is required.`;

interface TextRules {
    min?: number;
    max?: number;
}

/** A trimmed string that must be present. */
export function text(label: string, { min, max }: TextRules = {}) {
    let schema = z.string({ error: required(label) }).trim().min(1, required(label));
    if (min !== undefined) schema = schema.min(min, `The ${label} field must be at least ${min} characters.`);
    if (max !== undefined) schema = schema.max(max, `The ${label} field must not be greater than ${max} characters.`);
    return schema;
}

/** A trimmed string that may be left blank, which becomes `null`. */
export function optionalText(label: string, { max }: TextRules = {}) {
    let schema = z.string().trim();
    if (max !== undefined) schema = schema.max(max, `The ${label} field must not be greater than ${max} characters.`);
    return z.preprocess(blankToNull, schema.nullable());
}

export function email(label = 'email') {
    return text(label, { max: 255 })
        .pipe(z.email(`The ${label} field must be a valid email address.`))
        .transform((value) => value.toLowerCase());
}

export function optionalUrl(label: string, max = 500) {
    return z.preprocess(
        blankToNull,
        z
            .url({ error: `The ${label} field must be a valid URL.`, protocol: /^https?$/ })
            .max(max, `The ${label} field must not be greater than ${max} characters.`)
            .nullable(),
    );
}

export function optionalSlug() {
    return z.preprocess(
        blankToNull,
        z
            .string()
            .trim()
            .max(255, 'The slug field must not be greater than 255 characters.')
            .regex(SLUG_PATTERN, 'Use lowercase letters, numbers and single dashes.')
            .nullable(),
    );
}

export function optionalLocalTime(label: string) {
    return z.preprocess(
        blankToNull,
        z.string().regex(LOCAL_INPUT_PATTERN, `The ${label} field must match the format Y-m-d\\TH:i.`).nullable(),
    );
}

export function optionalId(label: string) {
    return z.preprocess(blankToNull, z.coerce.number({ error: `The selected ${label} is invalid.` }).int().nullable());
}

export function choice<const T extends readonly [string, ...string[]]>(label: string, values: T) {
    return z.enum(values, { error: `The selected ${label} is invalid.` });
}

export const checkbox = z.preprocess((value) => value === true || value === 'true' || value === '1', z.boolean());

export const isoDate = (label: string) =>
    z
        .string({ error: required(label) })
        .min(1, required(label))
        .regex(/^\d{4}-\d{2}-\d{2}$/, `The ${label} field must be a valid date.`);
