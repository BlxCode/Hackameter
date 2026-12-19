<script>
  import { hackatimeData } from "./main.svelte";
  import { socket } from "./initiateSocket.svelte";
  import ChestImage from "#lib/assets/chest.png";
  


function claimDailySpin() {
    socket.emit("requestDailySpinData");
    socket.once("dailySpinData", (data) => {
    if(data.eligible) {
      hackatimeData.dailySpinClaimed = true;
      hackatimeData.dailySpinReward = data.prize;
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
<h2>Claim your daily spin!</h2>
<img
  draggable="false"
  style="width:20rem; height:20rem;"
  src={ChestImage}
  alt="Chest"
  
/>

<style>
h2{
    margin-top: 2rem;
    margin-bottom:0px;
}
  img {
    margin-top: 0.5rem;
    user-select: none;
    cursor: pointer;
    transition:
      background-color 0.1s,
      border 0.1s;
  }
  img:hover {
    border: 2px solid var(--pico-primary-border);
    background-color: var(--pico-secondary-background);
    border-radius: 0.5rem;
  }
  img:active {
    border: 2px solid var(--pico-secondary-border);

    background-color: var(--pico-background);
  }
</style>
