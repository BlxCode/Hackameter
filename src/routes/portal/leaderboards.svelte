<script>
  import Zap from "@lucide/svelte/icons/zap";
  import {hackatimeData} from "./main.svelte";
  let isLeaderboardDataLoading = $state(true);

  import { socket } from "./initiateSocket.svelte";
  let leaderboardData = $state({
    points: { 0: { username: "Loading...", value: 0, photo: "" } },
    hours: { 0: { username: "Loading...", value: 0, photo: "" } },
  });
  function requestLeaderboardData() {
    socket.emit("request_leaderboard_data");

    socket.once("leaderboard_data", (data) => {
      console.log(data);
      // Handle the received leaderboard data here
      isLeaderboardDataLoading = false;
    leaderboardData = data;
      return data;
    });
  }
  requestLeaderboardData();

  let lbToShow = $state("points");

  let streakColor = $state("var(--pico-color)");

  $inspect(leaderboardData);

function changeLbToShow(lb) {
  lbToShow = lb;
}
let smallTextBelowButtonsDependingOnLbToShow = $derived(
  lbToShow === "points"
    ? "Leaderboard based on points earned in total."
    : "Leaderboard based on hours coded in the last 7 days.",
);

</script>

<div style="margin-top: 2rem; padding-left:2rem; padding-right:2rem;">
  {#key leaderboardData}
    {#if !isLeaderboardDataLoading}
      <h2 style="margin-bottom:0;">Leaderboard</h2>
      <small style="color: var(--pico-muted-color);">Leaderboards update every 30 minutes. No need to spam refresh.</small>
      <br>
      <div style="margin-top:0.5rem; ">
        <button style={"background-color: "+(lbToShow === "points" ? "var(--pico-primary-background)" : "var(--pico-secondary-background); color: var(--pico-secondary-color);")} onclick={() => changeLbToShow("points")}>Points</button> <button style={"background-color: "+(lbToShow === "hours" ? "var(--pico-primary-background)" : "var(--pico-secondary-background); color: var(--pico-secondary-color);")} onclick={() => changeLbToShow("hours")}>Hours</button>
    <br>
        <small style="color: var(--pico-muted-color);">{smallTextBelowButtonsDependingOnLbToShow}</small>
      </div>
            <br>

      <div id="lbWrapper" style="display: flex; gap: 1rem; margin-bottom: 1rem; flex-direction: column; justify-content: left; width: 100%; overflow-x:auto;padding:0.1rem;">
      
        {#each Object.values(leaderboardData[lbToShow]) as entry}
          <div class="leaderboard-entry" style="width: 100%; height:2.5rem; min-width:450px;">
            <article style="width:100%; display: flex; align-items: center; gap: 1rem; justify-content: space-between; padding: 0.5rem 1rem; height:2.5rem;">
              <span>{entry.rank}  <img draggable="false" style="margin-left:1rem;width: 2.5rem; height: 2.5rem; object-fit: cover; border-radius: 50%; border: 2px solid #ccc; user-select: none;" src={entry.photo} alt={`${entry.username}'s photo`} />
              {entry.username} <Zap style="margin-left:1rem;" /> {entry.streak||0} Days</span> <span>{Math.round(Number(entry.value))|| 0} {lbToShow === "points" ? "Points" : "Hours"}</span>
            </article>
          </div>
        {/each}
      </div>
    {:else}
      <p>Loading Leaderboard data...</p>
    {/if}
  {/key}
</div>

<style>
  @media (width < 600px) {
  #lbWrapper{
    overflow-x:auto;
  }
 
}
</style>