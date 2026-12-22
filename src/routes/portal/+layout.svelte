<script>
  import "../layout.css";
  import "../pico.fluid.css"
  import STONKS from "#lib/assets/stonks.png";
  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={STONKS} />
  <title>HackaMeter Portal</title>
  <script async src="https://www.googletagmanager.com/gtm.js?id=G-HDQVCBR3SN"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>

</svelte:head>
<svelte:body  />

{@render children()}

<style>
  * {
    text-align: center;
    font-family: "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif;
  }
  body {
    margin: 0;
    padding: 0;
    overflow: hidden;
  }
</style>
