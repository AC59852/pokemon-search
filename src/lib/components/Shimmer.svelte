<div class="shimmer" style="width: {width}; height: {height}; border-radius: {radius}"></div>

<script lang="ts">
  let {
    width = '100%',
    height = '1rem',
    radius = '4px'
  }: {
    width?: string;
    height?: string;
    radius?: string;
  } = $props();
</script>

<style>
  .shimmer {
    background: linear-gradient(
      90deg,
      #e0e0e0 25%,
      #f0f0f0 50%,
      #e0e0e0 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite;
  }

  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
</style>