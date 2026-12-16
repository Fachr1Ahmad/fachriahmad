import { router } from '@/lib/inertia';
import type { Message } from '@/types';

export function setRead(message: Message, isRead: boolean) {
    router.put(`/admin/messages/${message.id}/read`, { is_read: isRead }, { preserveScroll: true });
}
