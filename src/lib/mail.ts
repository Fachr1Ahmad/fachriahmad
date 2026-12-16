import 'server-only';

export interface ContactMessage {
    id: number;
    name: string;
    email: string;
    body: string;
}

const escape = (value: string) =>
    value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

function siteUrl(): string {
    return process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
}

export function messageReceivedEmail(message: ContactMessage) {
    const url = `${siteUrl()}/admin/messages/${message.id}`;
    const name = escape(message.name);

    return {
        subject: `New message from ${message.name}`,
        html: `
<div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #111;">
    <h1 style="font-size: 20px;">New message from ${name}</h1>
    <p>Someone sent a note through the contact form on your portfolio.</p>
    <div style="border-left: 4px solid #e8573f; background: #f5f5f5; padding: 16px; margin: 20px 0;">
        <strong>${name}</strong> &lt;${escape(message.email)}&gt;
        <div style="margin-top: 12px; white-space: pre-line;">${escape(message.body)}</div>
    </div>
    <p>Reply to this email to answer ${name} directly.</p>
    <p><a href="${url}" style="display: inline-block; background: #111; color: #fff; padding: 10px 18px; border-radius: 999px; text-decoration: none;">Open in inbox</a></p>
    <p style="font-size: 12px; color: #666;">Button not working? Open ${url}</p>
</div>`,
    };
}

/** Sends through Resend; without an API key the email is only logged, like the old `log` mailer. */
export async function notifyAdmins(to: string[], message: ContactMessage): Promise<void> {
    if (to.length === 0) return;

    const { subject, html } = messageReceivedEmail(message);
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
        console.info(`[mail] ${subject} → ${to.join(', ')}`);
        return;
    }

    const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            from: `${process.env.MAIL_FROM_NAME ?? 'Fachri Ahmad'} <${process.env.MAIL_FROM_ADDRESS ?? 'onboarding@resend.dev'}>`,
            to,
            reply_to: `${message.name} <${message.email}>`,
            subject,
            html,
        }),
    });

    if (!response.ok) {
        console.error(`[mail] Resend refused the notification (${response.status}): ${await response.text()}`);
    }
}
