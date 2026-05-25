export type SlimCard = {
  id: string;
  name: string;
  rarity: string;
  image: string;
  supertype: string;
  subtypes: string[];
  set: { id: string; name: string; series: string };
};

// Full API card objects stored here
export const cardStore = $state({
  allCards: [] as any[],   // full 250 from API
  loading: false,
  error: null as string | null,
  totalCount: 0,           // from API (may exceed 250)
  hasMore: false,          // true if totalCount > 250
});

export const PAGE_SIZE = 25;