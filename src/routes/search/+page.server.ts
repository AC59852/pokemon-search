import pokemon from '$lib/pokemon';

export async function load() {
  return {
    // Both streamed — page renders instantly with skeletons for both
    setsPromise: pokemon.set.where({ orderBy: '-releaseDate' })
      .then(r => r.data.map((s: any) => ({ id: s.id, name: s.name }))),

    filtersPromise: Promise.all([
      pokemon.rarity.all(),
      pokemon.subtype.all(),
    ]).then(([rarities, subtypes]) => ({
      rarities: rarities as unknown as string[],
      subtypes: subtypes as unknown as string[],
    }))
  };
}