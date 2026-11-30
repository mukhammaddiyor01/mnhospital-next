import { authorizedQuery } from '../auth/authorizedQuery';
import { publicQuery } from '../catalog/catalogApi';
import { parseId } from '../catalog/catalogModel';
import { parseComments, parseMine, type SocialKind } from './socialModel';

const specs = {
  doctor: { group: 'DOCTOR', get: 'getDoctor', like: 'likeTargetDoctor', arg: 'doctorId', fields: '_id meLiked { myFavorite } meFollowed { myFollowing }' },
  service: { group: 'SERVICE', get: 'getService', like: 'likeTargetService', arg: 'serviceId', fields: '_id meLiked { myFavorite }' },
  article: { group: 'ARTICLE', get: 'getArticle', like: 'likeTargetArticle', arg: 'articleId', fields: '_id meLiked { myFavorite }' },
} as const;

export async function fetchComments(id: string, signal: AbortSignal) {
  return parseComments(await publicQuery('getComments', `query($input: CommentsInquiry!) { getComments(input: $input) {
    list { _id commentStatus commentContent createdAt memberData { memberNick memberFullName } doctorData { docFullName } } } }`,
  { input: { page: 1, limit: 20, search: { commentRefId: parseId(id) } } }, signal));
}

export async function createComment(token: string, kind: SocialKind, id: string, commentContent: string) {
  await authorizedQuery(token, 'mutation($input: CommentInput!) { createComment(input: $input) { _id } }',
    { input: { commentGroup: specs[kind].group, commentContent, commentRefId: parseId(id) } });
}

export async function fetchMine(token: string, kind: SocialKind, id: string, signal?: AbortSignal) {
  const spec = specs[kind];
  const data = await authorizedQuery(token, `query($id: String!) { ${spec.get}(${spec.arg}: $id) { ${spec.fields} } }`,
    { id: parseId(id) }, signal);
  return parseMine(data[spec.get]);
}

export async function toggleLike(token: string, kind: SocialKind, id: string) {
  const spec = specs[kind];
  await authorizedQuery(token, `mutation($id: String!) { ${spec.like}(${spec.arg}: $id) { _id } }`, { id: parseId(id) });
}

export async function setFollow(token: string, doctorId: string, follow: boolean) {
  const name = follow ? 'subscribeDoctor' : 'unsubscribeDoctor';
  await authorizedQuery(token, `mutation($input: String!) { ${name}(input: $input) { _id } }`, { input: parseId(doctorId) });
}
