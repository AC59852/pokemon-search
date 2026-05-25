import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import pokemon from '$lib/pokemon';

export const GET: RequestHandler = async ({ url }) => {
  const setIds = url.searchParams.getAll('setId');
  const name = url.searchParams.get('name');
  const supertypes = url.searchParams.getAll('supertype');
  const subtypes = url.searchParams.getAll('subtype');
  const rarities = url.searchParams.getAll('rarity');

  if (!name && !setIds.length && !supertypes.length && !subtypes.length && !rarities.length) {
    return json({ error: 'Missing query' }, { status: 400 });
  }

  const parts = [
    setIds.length && `(${setIds.map(s => `set.id:${s}`).join(' OR ')})`,
    name && `name:*${name}*`,
  ].filter(Boolean).join(' ');

  // Fetch up to 250 — client handles display pagination
  const result = await pokemon.card.where({ q: parts, pageSize: 250, page: 1 });

  return json({
    cards: result.data,
    totalCount: result.totalCount,
    count: result.count,
  });
};