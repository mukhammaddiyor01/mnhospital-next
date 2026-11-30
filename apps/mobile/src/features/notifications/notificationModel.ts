export interface Notice {
  id: string;
  title: string;
  body: string | null;
  unread: boolean;
  createdAt: string | null;
}

const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : null);

export function parseNotices(value: unknown): Notice[] {
  const list = (value as { list?: unknown } | null)?.list;
  if (!Array.isArray(list)) throw new Error('Invalid notification response');
  return list.filter((item) => item?.notificationStatus !== 'ARCHIVED').map((item) => {
    if (!text(item?._id)) throw new Error('Invalid notification response');
    return {
      id: item._id,
      title: text(item.notificationTitle) ?? '—',
      body: text(item.notificationDesc),
      unread: item.notificationStatus === 'UNREAD',
      createdAt: text(item.createdAt),
    };
  });
}
