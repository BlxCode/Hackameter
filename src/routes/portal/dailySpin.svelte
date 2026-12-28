<script>
  import { hackatimeData } from "./main.svelte";
  import { socket } from "./initiateSocket.svelte";
  import ChestImage from "#lib/assets/chest.png";
    let { changePopup, currentPopup } = $props();
  const timeSinceLastClaim = $derived(Date.now() - hackatimeData["customData"].dailySpinLastClaimed || 0);
  let isEligible = $derived(timeSinceLastClaim >= 16 * 60 * 60 * 1000);
let isDarkMode = $state(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  $inspect("Time since last claim:", hackatimeData["customData"].dailySpinLastClaimed);
  function claimDailySpin() {
    socket.emit("requestDailySpinData");
    socket.once("dailySpinData", (data) => {
      if (data.eligible) {
        isEligible = false;
        hackatimeData.dailySpinClaimed = true;
        hackatimeData.dailySpinReward = data.prize;
        changePopup("dailySpinReward", { reward: data.prize });
      } else {
        hackatimeData.dailySpinClaimed = false;
        hackatimeData.dailySpinReward = null;
      }
    });
  }

  socket.on("dailySpinClaimed", (data) => {
    hackatimeData.dailySpinClaimed = data.claimed;
    hackatimeData.dailySpinReward = data.reward;
  });
</script>

<h2>Claim your daily chest!</h2>
{#if isEligible}
  <p>Click the chest to claim your daily reward!</p>
{:else}
  <p>
    You have already claimed your daily reward. Please wait until the next day
    to claim again.
  </p>
{/if}
<button onclick={claimDailySpin} disabled={!isEligible}>
  <img
    draggable="false"
    disabled={!isEligible}
    style="width:20rem; height:20rem;"
    src={ChestImage}
    alt="Chest"
  />
</button>

<style>
  h2 {
    margin-top: 2rem;
    margin-bottom: 0px;
  }
  button {
    margin-top: 0.5rem;
    user-select: none;
    cursor: pointer;
  }
</style>
