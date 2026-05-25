<div class="skeleton-panel">
  <div class="skeleton-section">
    <Shimmer width="60%" height="0.65rem" radius="2px" />
    <Shimmer height="2rem" radius="4px" />
    {#each Array(5) as _}
      <div class="skeleton-row">
        <Shimmer width="1rem" height="1rem" radius="2px" />
        <Shimmer height="0.8rem" />
      </div>
    {/each}
  </div>

  <div class="skeleton-section">
    <Shimmer width="50%" height="0.65rem" radius="2px" />
    {#each Array(7) as _}
      <div class="skeleton-row">
        <Shimmer width="1rem" height="1rem" radius="2px" />
        <Shimmer height="0.8rem" />
      </div>
    {/each}
  </div>

  <div class="skeleton-section">
    <Shimmer width="55%" height="0.65rem" radius="2px" />
    {#each Array(5) as _}
      <div class="skeleton-row">
        <Shimmer width="1rem" height="1rem" radius="2px" />
        <Shimmer height="0.8rem" />
      </div>
    {/each}
  </div>
</div>

<script lang="ts">
  import Shimmer from './Shimmer.svelte';
</script>

<style>
  .skeleton-panel {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  .skeleton-section {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .skeleton-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
</style>