<select bind:value={selectedSet} onchange={onchange}>
  <option value={null}>-- Select a set --</option>
  {#each sets as set (set.id)}
    <option value={set.id}>{set.name}</option>
  {/each}
</select>

<script lang="ts">
  type CardSet = { id: string; name: string };
  let { sets, selectedSet = $bindable(), onchange }: { 
    sets: CardSet[];
    selectedSet: string | null;
    onchange: () => void;
  } = $props();
</script>