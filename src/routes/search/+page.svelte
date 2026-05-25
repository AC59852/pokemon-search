<div class="search-layout">
  <aside class="sidebar">
    <SupertypeButtons onchange={handleFilterChange} />
    {#await Promise.all([data.setsPromise, data.filtersPromise])}
      <FilterPanelSkeleton />
    {:then [sets, filters]}
      <FilterPanel
        rarities={filters.rarities}
        subtypes={filters.subtypes}
        sets={sets}
        onchange={handleFilterChange}
      />
    {:catch}
      <p>Failed to load filters.</p>
    {/await}
    {#if hasActiveFilters}
      <button class="clear-filters" onclick={handleClearFilters}>Clear filters</button>
    {/if}
  </aside>

  <main class="results">
    <div class="search-top">
      <SearchBar bind:searchTerm onsearch={handleSearch} />
      {#if cardStore.totalCount > 0}
        <p class="result-count">
          {cardStore.totalCount} card{cardStore.totalCount === 1 ? '' : 's'} found
          {#if cardStore.hasMore}— showing first 250{/if}
        </p>
      {/if}
    </div>

    {#if cardStore.loading}
      <CardGridSkeleton />
    {:else if cardStore.error}
      <p>{cardStore.error}</p>
    {:else if cardStore.allCards.length === 0}
      <p class="empty">Search for a card or select a set to get started.</p>
    {:else}
      <div class="card-grid">
        {#each pagedCards as card (card.id)}
          <SlimCard cardData={card} />
        {/each}
      </div>
    {/if}

    <Pagination {page} {totalPages} onpage={goToPage} />
  </main>
</div>

<script lang="ts">
  import SearchBar from '$lib/components/SearchBar.svelte';
  import SlimCard from '$lib/components/SlimCard.svelte';
  import Pagination from '$lib/components/Pagination.svelte';
  import SupertypeButtons from '$lib/components/SupertypeButtons.svelte';
  import FilterPanel from '$lib/components/FilterPanel.svelte';
  import FilterPanelSkeleton from '$lib/components/FilterPanelSkeleton.svelte';
  import CardGridSkeleton from '$lib/components/CardGridSkeleton.svelte';
  import { cardStore, PAGE_SIZE } from '$lib/stores/cardStore.svelte';
  import { filterStore, clearFilters } from '$lib/stores/filterStore.svelte';

  let { data } = $props();
  let searchTerm = $state('');
  let page = $state(1);

  // Client-side filtered view applied on top of allCards
  const filteredCards = $derived.by(() => {
    return cardStore.allCards.filter(card => {
      const matchesSupertype = filterStore.supertypes.length === 0
        || filterStore.supertypes.some(s => card.supertype === s);
      const matchesSubtype = filterStore.subtypes.length === 0
        || filterStore.subtypes.some(s => card.subtypes?.includes(s));
      const matchesRarity = filterStore.rarities.length === 0
        || filterStore.rarities.includes(card.rarity);
      return matchesSupertype && matchesSubtype && matchesRarity;
    });
  });

  // Slice for current display page
  const pagedCards = $derived.by(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredCards.slice(start, start + PAGE_SIZE);
  });

  const totalPages = $derived(Math.ceil(filteredCards.length / PAGE_SIZE));

  const hasActiveFilters = $derived(
    filterStore.supertypes.length > 0 ||
    filterStore.subtypes.length > 0 ||
    filterStore.rarities.length > 0 ||
    filterStore.sets.length > 0
  );

  async function fetchCards() {
    if (!searchTerm.trim() && !filterStore.sets.length) {
      cardStore.allCards = [];
      cardStore.totalCount = 0;
      cardStore.hasMore = false;
      return;
    }

    cardStore.loading = true;
    cardStore.error = null;

    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set('name', searchTerm.trim());
    filterStore.sets.forEach(s => params.append('setId', s));
    // supertypes/subtypes/rarities intentionally omitted — handled client-side

    const res = await fetch(`/api/cards?${params}`);
    if (!res.ok) {
      cardStore.error = 'Failed to fetch cards';
      cardStore.loading = false;
      return;
    }

    const { cards, totalCount } = await res.json();
    cardStore.allCards = cards;
    cardStore.totalCount = totalCount;
    cardStore.hasMore = totalCount > 250;
    cardStore.loading = false;
  }

  function handleSearch() {
    page = 1;
    fetchCards();
  }

  function handleFilterChange() {
    page = 1;
    fetchCards();
  }

  function handleClearFilters() {
    clearFilters();
    page = 1;
    fetchCards();
  }

  function goToPage(p: number) {
    page = p;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<style>
  .search-layout {
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: 2rem;
    padding: 1rem;
  }
  .search-top {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
  }
  .result-count {
    font-size: 0.8rem;
    color: #888;
    white-space: nowrap;
  }
  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(265px, 1fr));
    gap: 1.7rem;
  }
  .clear-filters {
    margin-top: 1rem;
    background: none;
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 0.3rem 0.75rem;
    font-size: 0.8rem;
    cursor: pointer;
    color: #666;
  }
  .empty {
    color: #888;
    font-size: 0.9rem;
    margin-top: 2rem;
    text-align: center;
  }
</style>