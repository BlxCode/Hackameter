<script>
  import { hackatimeData } from "./main.svelte";
  import Trophy from "@lucide/svelte/icons/trophy";

  let thereAreAchievements = $state(false);
  const allIcons = {
    trophy: Trophy,
  }
  const allAchievements = {
    bigGoalCompleted: {
      name: "Big Goal Completed",
      description: "Complete a Big Goal to earn this achievement.",
      icon: allIcons.trophy,
    },
  };
  console.log(hackatimeData);
</script>
<h2 style="margin-top:2rem;">Achievements</h2>
  <p>Here are the achievements you have unlocked so far:</p>
<div style="display:flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem; margin: 1rem; text-align:center;">
  
{#each Object.entries(hackatimeData.customData.achievements) as [key, value]}
       {@const Icon = allAchievements[key].icon}

  {#if value}
    {#if allAchievements[key]}
      <article
    
        style="display:flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem; margin: 1rem; text-align:center;"
      >
      <Icon />
        <p style="font-weight: bold;">{allAchievements[key].name}</p>
        <p>{allAchievements[key].description}</p>
        <p>{hackatimeData.customData.achievements[key].message}</p>
        <p>Achieved on: {new Date(hackatimeData.customData.achievements[key].dateClaimed).toLocaleDateString()}</p>
      </article>
    {/if}
  {/if}
{/each}
<h2>Locked Achievements</h2>
{#each Object.entries(allAchievements) as [key, value]}
  {#if !hackatimeData.customData.achievements[key]}
    <article
      style="display:flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem; margin: 1rem; text-align:center;"
    >
      <value.icon />
      <p style="font-weight: bold;">{value.name}</p>
      <p>{value.description}</p>
    </article>
  {/if}
{/each}
</div>