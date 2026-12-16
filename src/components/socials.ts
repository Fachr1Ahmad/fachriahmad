import { Github, Globe, Linkedin, Mail } from 'lucide-react';

export const EMAIL = 'fachriahmad1401@gmail.com';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const LOCATION = 'Central Jakarta, DKI Jakarta, Indonesia';

export const GITHUB = { label: 'GitHub', handle: '@Fachr1Ahmad', href: 'https://github.com/Fachr1Ahmad', icon: Github };
export const LINKEDIN = {
    label: 'LinkedIn',
    handle: 'in/fachriahmad',
    href: 'https://linkedin.com/in/fachriahmad',
    icon: Linkedin,
};

export const contactLinks = [
    { label: 'Email', handle: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
    LINKEDIN,
    GITHUB,
    { label: 'Website', handle: new URL(SITE_URL).host, href: SITE_URL, icon: Globe },
];
