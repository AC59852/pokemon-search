<div class="supertype-buttons">
  {#each SUPERTYPES as type}
    <button
      class:active={filterStore.supertypes.includes(type)}
      onclick={() => { toggleFilter('supertypes', type); onchange(); }}
    >
      {type}
    </button>
  {/each}
</div>

<script lang="ts">
  import { filterStore, toggleFilter } from '$lib/stores/filterStore.svelte';
  const SUPERTYPES = ['Pokémon', 'Trainer', 'Energy'];
  let { onchange }: { onchange: () => void } = $props();
</script>

<style>
  .supertype-buttons {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
  }
  button {
    padding: 0.4rem 1rem;
    border: 1px solid #ccc;
    border-radius: 999px;
    background: transparent;
    cursor: pointer;
    font-size: 0.875rem;
    transition: all 0.15s ease;
  }
  button.active {
    background: #4570FF;
    color: white;
    border-color: #4570FF;
  }
</style>