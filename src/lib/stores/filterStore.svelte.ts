export const filterStore = $state({
  supertypes: [] as string[],
  subtypes: [] as string[],
  rarities: [] as string[],
  sets: [] as string[],
});

export function toggleFilter(key: keyof typeof filterStore, value: string) {
  const list = filterStore[key] as string[];
  const idx = list.indexOf(value);
  if (idx === -1) list.push(value);
  else list.splice(idx, 1);
}

export function clearFilters() {
  filterStore.supertypes = [];
  filterStore.subtypes = [];
  filterStore.rarities = [];
  filterStore.sets = [];
}