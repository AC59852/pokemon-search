<script lang="ts">
  let { cardData }: { cardData: any } = $props();
</script>

<div class="slim-card">
  <img
    src={cardData.images?.small}
    alt={cardData.name}
    loading="lazy"
    decoding="async"
  />
  <div class="card-set">
    <p>{cardData.set.name}</p>
  </div>
  <div class="info">
    <h3>{cardData.name}</h3>
    <p>{cardData.rarity}</p>
  </div>
</div>

<style>
  img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    object-fit: contain;
  }
</style>