/**
 * Creates the CMS admin account, or resets its password if it already exists.
 *
 *   npm run admin:create -- --email you@example.com [--name "Your Name"]
 */
import { stdin as input, stdout as output } from 'node:process';
import { createInterface } from 'node:readline/promises';
import { parseArgs } from 'node:util';

import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';

import { db } from '../src/db';
import { users } from '../src/db/schema';

async function main() {
    const { values } = parseArgs({ options: { email: { type: 'string' }, name: { type: 'string' } } });
    const prompt = createInterface({ input, output });

    const email = (values.email ?? (await prompt.question('Admin email address: '))).trim().toLowerCase();
    if (!email.includes('@')) throw new Error('Enter an email address.');

    const password = process.env.ADMIN_PASSWORD ?? (await prompt.question('Password (at least 12 characters): '));
    prompt.close();
    if (password.length < 12) throw new Error('Use at least twelve characters.');

    const hash = await bcrypt.hash(password, 12);
    const [existing] = await db().select().from(users).where(eq(users.email, email));

    if (existing) {
        await db().update(users).set({ password: hash }).where(eq(users.id, existing.id));
        console.log(`Password reset for ${email}.`);
    } else {
        await db()
            .insert(users)
            .values({ email, name: values.name ?? 'Fachri Ahmad', password: hash });
        console.log(`Admin account created for ${email}.`);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error instanceof Error ? error.message : error);
        process.exit(1);
    });
