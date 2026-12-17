<script lang="ts">
  let { data } = $props();
</script>

<svelte:head><title>SvelteKit on Bavrik</title></svelte:head>

<main>
  <h1>SvelteKit on Bavrik</h1>
  <p>Rendered on the server at <time datetime={data.renderedAt}>{data.renderedAt}</time>.</p>
</main>

<style>
  main { max-width: 40rem; margin: 20vh auto; padding: 0 1.5rem; font-family: system-ui, sans-serif; }
</style>
