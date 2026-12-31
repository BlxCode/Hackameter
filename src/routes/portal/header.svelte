
<script>
  import { hackatimeData } from "./main.svelte";
  import CirclesSmall from "@lucide/svelte/icons/circles-small";
  let { menuClicked = $bindable(false) } = $props();
  let xpAmt = $state()
if (hackatimeData.customData && hackatimeData.customData.points) {
  xpAmt = hackatimeData.customData.points;
} else {
  xpAmt = 0;
}

</script>
<div style="width: fit-content;">
<button onclick = {() => { menuClicked = !menuClicked; }}  id="menu" class="secondary" style="margin:0.5rem; display:none;">Menu</button>
    <h1 style="margin-top:auto;margin-bottom:auto;">HackaMeter</h1>

    {#if !hackatimeData.simpleData.userName}

<span style="margin:auto; position: absolute; left: 50%; transform: translateX(-50%);" role="alert" data-variant="danger">
 Please link your slack account to transfer profile data to your HackaMeter profile.
</span>
    {/if}
  <div style=" position: absolute; right: 1rem; display: flex; gap: 0.5rem;" id="portal-header-buttons">
  <button style="cursor:default;" data-tooltip="HackaMeter Points" data-placement="left" class="secondary">
 <CirclesSmall/> {xpAmt} 
  </button>
  </div>
</div>

<style>
@media (width <= 1000px) {
  #portal-header-buttons {
    display: none !important;
  }
  #menu {
    display: block !important;
  }
}
  div {
    display: flex;
    align-items: center;
    padding: 0.5rem;
    color: white;
  }
</style>
