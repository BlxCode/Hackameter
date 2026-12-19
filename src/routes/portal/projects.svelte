<script>
  import { hackatimeData } from "./main.svelte";
  let searchTerm = $state("");
  function openHackaTimeProjectsStats(project) {
    let windowWidth = window.innerWidth;
    let windowHeight = window.innerHeight;

    window.open(
      `https://hackatime.hackclub.com/my/projects/${project}`,
      "HackaTime Projects Stats Page",
      `width=${windowWidth > 1000 ? windowWidth / 2 : windowWidth / 1.2},height=${windowHeight / 1.6},top=${windowHeight / 4},left=${windowWidth / 4}`,
    );
  }
</script>
<h2 style="margin-top:2rem;">Projects Stats</h2>
<button style="margin-top:0.5rem;" onclick={() => openHackaTimeProjectsStats("")}>
  Open HackaTime Projects Stats Page
</button>

<br />
<br />
<input type="search" placeholder="Search for a project..." oninput={(e) => {
  searchTerm = e.target.value;
}} />

<div
  style="margin-top:1rem; display:flex; flex-direction:row; gap:1rem; flex-wrap:wrap; margin:auto; justify-content:center; align-items:center;"
>
  {#each (hackatimeData.simpleData.allProjects.filter((project) => {
    return project.name.toLowerCase().includes(searchTerm.toLowerCase());
  })) as project}
    <article style="width:20rem;">
      <span
        style="display:flex; align-items:center; justify-content: space-between;"
      >
        <span class="projectName">
          {project.name.length > 16
            ? project.name.slice(0, 16) + "..."
            : project.name}
        </span>
        <strong>{Math.round(project.total_seconds / 3600)} hours</strong>
      </span>
      <br />
      <button
        class="secondary outline"
        style="font-size:0.8rem; margin-top: 1rem; width:100%;"
        onclick={() => openHackaTimeProjectsStats(project.name)}
      >
        View Stats
      </button>
    </article>
  {/each}
</div>
