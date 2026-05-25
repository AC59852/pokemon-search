{#if totalPages > 1}
  <nav class="pagination">
    <button disabled={page <= 1} onclick={() => onpage(page - 1)}>‹ Prev</button>
    {#each pageNumbers as p}
      {#if p === '...'}
        <span class="ellipsis">…</span>
      {:else}
        <button class:active={p === page} onclick={() => onpage(Number(p))}>
          {p}
        </button>
      {/if}
    {/each}
    <button disabled={page >= totalPages} onclick={() => onpage(page + 1)}>Next ›</button>
  </nav>
{/if}

<script lang="ts">
  let { page, totalPages, onpage }: {
    page: number;
    totalPages: number;
    onpage: (page: number) => void;
  } = $props();

  const pageNumbers = $derived.by(() => {
    const total = totalPages;
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages: (number | '...')[] = [1];
    if (page > 3) pages.push('...');
    const start = Math.max(2, page - 1);
    const end = Math.min(total - 1, page + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (page < total - 2) pages.push('...');
    pages.push(total);
    return pages;
  });
</script>

<style>
  .pagination {
    display: flex; align-items: center; gap: 0.25rem;
    margin-top: 2rem; justify-content: center;
  }
  button {
    padding: 0.4rem 0.75rem; border: 1px solid #ccc;
    border-radius: 4px; background: transparent;
    cursor: pointer; font-size: 0.875rem; transition: all 0.15s ease;
  }
  button:disabled { opacity: 0.4; cursor: not-allowed; }
  button.active { background: #4570FF; color: white; border-color: #4570FF; }
  .ellipsis { padding: 0.4rem 0.25rem; color: #888; }
</style>