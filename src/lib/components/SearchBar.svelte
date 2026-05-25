<div class="search-bar">
  <input
    type="text"
    placeholder="Search Pokémon..."
    bind:value={searchTerm}
    onkeydown={handleKeydown}
  />
</div>

<script lang="ts">
  let { searchTerm = $bindable(), onsearch }: {
    searchTerm: string;
    onsearch: () => void;
  } = $props();

  function handleKeydown(e: KeyboardEvent) {
    if (e.key !== 'Enter') return;
    onsearch();
  }
</script>