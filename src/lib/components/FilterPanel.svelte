<div class="filter-panel">
  <div class="filter-section">
    <h3>Set</h3>
    <input
      class="filter-search"
      type="text"
      placeholder="Search sets..."
      bind:value={setSearch}
    />
    <ul class="filter-list scrollable">
      {#each filteredSets as set}
        <li>
          <label class:active={filterStore.sets.includes(set.id)}>
            <input
              type="checkbox"
              checked={filterStore.sets.includes(set.id)}
              onchange={() => { toggleFilter('sets', set.id); onchange(); }}
            />
            {set.name}
          </label>
        </li>
      {/each}
    </ul>
  </div>

  <div class="filter-section">
    <h3>Rarity</h3>
    <ul class="filter-list">
      {#each PINNED_RARITIES as rarity}
        <li>
          <label class:active={filterStore.rarities.includes(rarity)}>
            <input
              type="checkbox"
              checked={filterStore.rarities.includes(rarity)}
              onchange={() => { toggleFilter('rarities', rarity); onchange(); }}
            />
            {rarity}
          </label>
        </li>
      {/each}
      {#if showAllRarities}
        {#each unpinnedRarities as rarity}
          <li>
            <label class:active={filterStore.rarities.includes(rarity)}>
              <input
                type="checkbox"
                checked={filterStore.rarities.includes(rarity)}
                onchange={() => { toggleFilter('rarities', rarity); onchange(); }}
              />
              {rarity}
            </label>
          </li>
        {/each}
      {/if}
    </ul>
    <button class="toggle-more" onclick={() => showAllRarities = !showAllRarities}>
      {showAllRarities ? 'Show less' : `+ ${unpinnedRarities.length} more`}
    </button>
  </div>

  <div class="filter-section">
    <h3>Subtype</h3>
    <ul class="filter-list scrollable">
      {#each subtypes as subtype}
        <li>
          <label class:active={filterStore.subtypes.includes(subtype)}>
            <input
              type="checkbox"
              checked={filterStore.subtypes.includes(subtype)}
              onchange={() => { toggleFilter('subtypes', subtype); onchange(); }}
            />
            {subtype}
          </label>
        </li>
      {/each}
    </ul>
  </div>
</div>

<script lang="ts">
  import { filterStore, toggleFilter } from '$lib/stores/filterStore.svelte';

  let { rarities, subtypes, sets, onchange }: {
    rarities: string[];
    subtypes: string[];
    sets: { id: string; name: string }[];
    onchange: () => void;
  } = $props();

  const PINNED_RARITIES = [
    'Illustration Rare',
    'Special Illustration Rare',
    'Rare Holo VMAX',
    'Rare Holo V',
    'Trainer Gallery Rare Holo',
    'Ultra Rare',
    'Hyper Rare',
  ];

  let showAllRarities = $state(false);
  let setSearch = $state('');

  const unpinnedRarities = $derived(rarities.filter(r => !PINNED_RARITIES.includes(r)));
  const filteredSets = $derived(
    sets.filter(s => s.name.toLowerCase().includes(setSearch.toLowerCase()))
  );
</script>

<style>
  .filter-panel { display: flex; flex-direction: column; gap: 1.5rem; }
  .filter-section h3 {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 0.5rem;
    color: #888;
  }
  .filter-list {
    list-style: none; padding: 0; margin: 0;
    display: flex; flex-direction: column; gap: 0.25rem;
  }
  .filter-list.scrollable { max-height: 200px; overflow-y: auto; }
  label {
    display: flex; align-items: center; gap: 0.5rem;
    font-size: 0.875rem; cursor: pointer;
    padding: 0.2rem 0.4rem; border-radius: 4px;
  }
  label.active { color: #4570FF; font-weight: 500; }
  .toggle-more {
    background: none; border: none; color: #4570FF;
    font-size: 0.8rem; cursor: pointer; padding: 0.25rem 0; margin-top: 0.25rem;
  }
  .filter-search {
    width: 100%; padding: 0.3rem 0.5rem; margin-bottom: 0.5rem;
    border: 1px solid #ccc; border-radius: 4px;
    font-size: 0.8rem; box-sizing: border-box;
  }
</style>