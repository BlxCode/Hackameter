<script>
  import "./layout.css";
  import STONKS from "#lib/assets/STONKS.png";
  import "./pico.fluid.css";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={STONKS} />
  <title>HackaMeter</title>
  <script async src="https://www.googletagmanager.com/gtm.js?id=G-HDQVCBR3SN"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>

</svelte:head>
<svelte:body />
{@render children()}

<style>
  * {
    text-align: center;
    font-family: "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif;
  }
</style>
