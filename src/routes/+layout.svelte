<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	// @ts-ignore: missing type declarations for pokemontcgsdk

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}
