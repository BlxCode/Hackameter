<script>
  import { hackatimeData } from "./main.svelte";
  import { socket } from "./initiateSocket.svelte";
  let bigGoals = $state(false);
  let daysLeft = $state();
  let { changePopup, currentPopup } = $props();
  if (hackatimeData.customData && hackatimeData.customData.bigGoal) {
    if (hackatimeData.customData.bigGoal["name"]) {
      bigGoals = true;
      daysLeft = Number(
        (
          (new Date(hackatimeData.customData.bigGoal.date).getTime() -
            new Date().getTime()) /
          (1000 * 60 * 60 * 24)
        ).toFixed(1),
      );
    } else {
      bigGoals = false;
    }
  } else {
    bigGoals = false;
  }
  console.log(hackatimeData.simpleData.last3WeeksAverage);

function claimPoints(event) {
event.target.disabled = true;
event.target.innerText = "Claiming Points...";
  if (hackatimeData.customData.bigGoal.status == "completed") {
    socket.emit("claimBigGoalPoints", {
    
    });
    socket.once("bigGoalPointsClaimed", (response) => {
      event.target.disabled = false;
      event.target.innerText = "Claimed Points";
      if (response.success) {
        alert(
          `You have claimed ${hackatimeData.customData.bigGoal.amount} points for completing your Big Goal!`,
        );
        hackatimeData.customData.bigGoal.status = "claimed";
        alert("Refreshing page to update your points and badge...");
        location.reload();
      } else {
        alert(
          `There was an error claiming your points: ${response.error}. Please try again later.`,
        );
      }
    });
  } else {
    alert("You cannot claim points for a goal that is not completed.");
  }
}





</script>

<div
  style="display:block; flex-direction: row; gap: 0.5rem; flex-wrap: wrap;margin:1rem; text-align:center; height:100%;"
>
  <div
    style="display:block; padding:1rem; text-align:center; width:100%; padding-left:2rem; padding-right:2rem;"
  >
    <h2>Big Goals</h2>
    <br />
    <p>
      Big Goals are a way to set long-term goals for yourself, and your
      projects. They are ment to be challenging, ambitious, but achievable. They
      are a way to push yourself to achieve more than what you thought was
      possible. Once you complete a Big Goal, you will be awarded with points,
      and a badge provided this is your first time completing one.
    </p>
  </div>
  <!--- IF THERE ARE BIG GOALS --->
  <div
    style="display:block; padding:1rem; text-align:center; width:100%; padding-left:2rem; padding-right:2rem;"
  >
    {#if bigGoals}
      <article>
        <h3 style="font-weight:700;">Current Big Goal:</h3>
        <h4 style="margin-bottom:0.1rem;">
          {hackatimeData.customData.bigGoal.name}
        </h4>
        <p style="margin-top:0.1rem; margin-bottom:0rem;">
          {hackatimeData.customData.bigGoal.description}
        </p>
        <p style="margin-top:0.1rem; margin-bottom:0rem;">
          Code for {hackatimeData.customData.bigGoal.amount} hours
        </p>
        <p style="margin-top:0.1rem; margin-bottom:0rem;">
          Before Date: {hackatimeData.customData.bigGoal.date} ({daysLeft} Days away)
        </p>
        <p style="margin-top:0.1rem; margin-bottom:0rem;">
          In Projects: {hackatimeData.customData.bigGoal.projects == "𝓪𝔩𝓵"
            ? "All Projects"
            : hackatimeData.customData.bigGoal.projects.length < 4
              ? hackatimeData.customData.bigGoal.projects.join(", ")
              : `${hackatimeData.customData.bigGoal.projects.length} projects`}
        </p>
      </article>
      <br />
      {#if hackatimeData.customData.bigGoal.status == "active" && hackatimeData.customData.bigGoal.expired == "false"}
        <article>
          <h4>Goal Progress</h4>
          <progress
            style="margin-bottom:0.25rem;"
            value={Number(hackatimeData.customData.bigGoal.totalHours) || 0}
            max={Number(hackatimeData.customData.bigGoal.amount) || 0}
          ></progress>
          <small style="margin-top:0px;">
            {Number(hackatimeData.customData.bigGoal.totalHours).toFixed(1)} / {hackatimeData
              .customData.bigGoal.amount} hours completed ({(
              (Number(hackatimeData.customData.bigGoal.totalHours) /
                Number(hackatimeData.customData.bigGoal.amount)) *
              100
            ).toFixed(1) || 0}%)
          </small>

          <p>
            Now, you must code {(
              Number(hackatimeData.customData.bigGoal.amount) -
              Number(hackatimeData.customData.bigGoal.totalHours)
            ).toFixed(1)} more hours total to complete your goal. <br />
            That's approximately {(
              (Number(hackatimeData.customData.bigGoal.amount) -
                Number(hackatimeData.customData.bigGoal.totalHours)) /
              (Number(hackatimeData.simpleData.last3WeeksAverage) / 3600 / 7)
            ).toFixed(1)} days of work at your
            <span
              data-tooltip="Your average coding time over the last 3 weeks. (If you, for example attended a hackathon during that time, this will be affected.)"
            >
              current pace.
            </span>
            <br />
            {(Number(hackatimeData.customData.bigGoal.amount) -
              Number(hackatimeData.customData.bigGoal.totalHours)) /
              Number(daysLeft) >
            0
              ? `Lock in!!`
              : "You are on track!"}
          </p>
        </article>
        <br />
        <article>
          <h4>Daily Progress</h4>
          <progress
            value={Number(hackatimeData.customData.bigGoal.todayHours)}
            max={Number(
              hackatimeData.customData.bigGoal.amount -
                Number(hackatimeData.customData.bigGoal.totalHours),
            ) / Number(daysLeft)}
          ></progress>
          <small style="margin-top:0px;">
            {Number(hackatimeData.customData.bigGoal.todayHours).toFixed(1)} / {(
              Number(
                hackatimeData.customData.bigGoal.amount -
                  Number(hackatimeData.customData.bigGoal.totalHours),
              ) / Number(daysLeft)
            ).toFixed(1)} hours completed ({(
              (Number(hackatimeData.customData.bigGoal.todayHours) /
                (Number(
                  hackatimeData.customData.bigGoal.amount -
                    Number(hackatimeData.customData.bigGoal.totalHours),
                ) /
                  Number(daysLeft))) *
              100
            ).toFixed(1)}%)
          </small>
          <p>
            To finish any goal, small steps are key. Try to code each day to
            stay on track. <br />
            <span style="background-color:rgba(255, 255, 0, 0.25);">
              Code for {(
                Number(
                  hackatimeData.customData.bigGoal.amount -
                    Number(hackatimeData.customData.bigGoal.totalHours),
                ) / Number(daysLeft)
              ).toFixed(1)} hours per day
            </span> to finish your goal on time.
          </p>
          <br />
        </article>
      {:else if hackatimeData.customData.bigGoal.status == "completed"}
        <article id="completedCard">
          <h3>Congratulations!</h3>
          <p>You have completed your Big Goal!</p>
          <p>
            You have earned {hackatimeData.customData.bigGoal.amount} points and
            a badge for completing your goal.
          </p>
          <button onclick={claimPoints}>Claim Points!</button>
        </article>
      {:else if hackatimeData.customData.bigGoal.expired == "true"}
        <article id="failedCard">
          <h3>Oh no!</h3>
          <p>Your Big Goal has expired.</p>
          <p>Unfortunately, you did not complete your goal on time.</p>
        </article>
      {/if}
    {:else}
      <article>
        <h3>There are no Big Goals yet.</h3>
        <p>Create a new Big Goal to get started.</p>
        <button onclick={() => changePopup("newBigGoals")}>
          Create Big Goal
        </button>
      </article>
    {/if}
  </div>
</div>

<style>
  @media (prefers-color-scheme: dark) {
    #completedCard {
      background-color: #263b2d !important;
      border: 1px solid #426b4c !important;
    }
    #failedCard {
      background-color: #421d19 !important;
      border: 1px solid #78372c !important;
    }
  }
  #completedCard {
    background-color: #e8f5eb;
    border: 1px solid #b2d7ba;
  }
  #failedCard {
    background-color: #fceae7;
    border: 1px solid #e9b6ad;
  }
  article {
    flex: 1;
    vertical-align: middle;
    min-width: 15rem;
    width: 50%;

    margin: auto;
  }
  .row {
    text-align: center;
    justify-content: center;
    padding-left: 1.25rem;
    padding-right: 1.25rem;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
</style>
