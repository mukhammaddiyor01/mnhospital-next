export type SocialKind = 'doctor' | 'service' | 'article';

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string | null;
}

export const COMMENT_MAX = 1000;

const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : null);

export function parseComments(value: unknown): Comment[] {
  const list = (value as { list?: unknown } | null)?.list;
  if (!Array.isArray(list)) throw new Error('Invalid comments response');
  return list.filter((item) => (item?.commentStatus ?? 'ACTIVE') === 'ACTIVE').map((item) => {
    if (!text(item?._id)) throw new Error('Invalid comments response');
    return {
      id: item._id,
      author: text(item.doctorData?.docFullName) ?? text(item.memberData?.memberFullName) ?? text(item.memberData?.memberNick) ?? '—',
      text: text(item.commentContent) ?? '',
      createdAt: text(item.createdAt),
    };
  });
}

// `following` stays null where the server has no follow state.
export function parseMine(value: unknown) {
  const item = value as { meLiked?: { myFavorite?: boolean }[]; meFollowed?: { myFollowing?: boolean }[] } | null;
  if (!item) throw new Error('Invalid response');
  return { liked: Boolean(item.meLiked?.[0]?.myFavorite), following: Boolean(item.meFollowed?.[0]?.myFollowing) };
}
