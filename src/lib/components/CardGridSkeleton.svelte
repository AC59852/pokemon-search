<div class="card-grid-skeleton">
  {#each Array(count) as _}
    <div class="card-skeleton">
      <Shimmer height="200px" radius="8px" />
      <div class="card-skeleton-info">
        <Shimmer width="70%" height="0.875rem" />
        <Shimmer width="45%" height="0.75rem" />
      </div>
    </div>
  {/each}
</div>

<script lang="ts">
  import Shimmer from './Shimmer.svelte';
  let { count = 12 }: { count?: number } = $props();
</script>

<style>
  .card-grid-skeleton {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 1rem;
  }
  .card-skeleton {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .card-skeleton-info {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0 0.25rem;
  }
</style>