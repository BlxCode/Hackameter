<script>
  import { hackatimeData } from "./main.svelte";

  const userName = $state({ data: "Username Not Found" });
  let { changeDashboard, currentDashboard } = $props();

  let imageSrc = $state(
    "https://placehold.co/600x600?text=?",
  );
  $effect(() => {
    if (hackatimeData.simpleData.userName) {
      userName.data = hackatimeData.simpleData.userName;
      imageSrc = hackatimeData.simpleData.photo || imageSrc;
    }
   
    
  });
</script>

<nav>
  <section
    aria-label="User Info"
    style="width: fit-content; display: flex; align-items: center; margin-bottom: 1rem;"
  >
    <img
      src={imageSrc}
      alt="User Image"
      width="45"
      height="45"
      style="border-radius: 50%; border: 2px solid #ccc;"
      draggable="false"
    />
    <h3 style="margin-top: auto; margin-bottom:auto; margin-left: 0.5rem;">
      {userName.data}
    </h3>
  </section>
  <span id="portal-sidebar-links">
  <section aria-label="Stats">
    <small>Stats</small>
    <ul>
      <li>
        <a
          draggable="false"
          href="?dashboard=default"
          aria-current={currentDashboard === "overview" ? "page" : "none"}
          class={currentDashboard === "overview" ? "outline" : ""}
          onclick={(e) => changeDashboard("overview")}
        >
          Quick Overview
        </a>
      </li>
      <li>
        <a
          draggable="false"
          href="?dashboard=projects"
          aria-current={currentDashboard === "projects" ? "page" : "none"}
          class={currentDashboard === "projects" ? "outline" : ""}
          onclick={(e) => changeDashboard("projects")}
        >
          Projects
        </a>
      </li>
      <li>
        <a
          draggable="false"
          href="?dashboard=achievements"
          aria-current={currentDashboard === "achievements" ? "page" : "none"}
          class={currentDashboard === "achievements" ? "outline" : ""}
          onclick={(e) => changeDashboard("achievements")}
        >
          Achievements
        </a>
      </li>
      <section />
      <section aria-label="HackaMeter Exclusives">
        <small>HackaMeter Exclusives</small>
        <li>
          <a
            draggable="false"
            href="?dashboard=dailySpin"
            aria-current={currentDashboard === "dailySpin" ? "page" : "none"}
            class={currentDashboard === "dailySpin" ? "outline" : ""}
            onclick={(e) => changeDashboard("dailySpin")}
          >
            Daily Chest
          </a>
        </li>
        <li>
          <a
            draggable="false"
            href="?dashboard=dailyQuests"
            aria-current={currentDashboard === "dailyQuests" ? "page" : "none"}
            class={currentDashboard === "dailyQuests" ? "outline" : ""}
            onclick={(e) => changeDashboard("dailyQuests")}
          >
            Daily Quests
          </a>
        </li>
        <li>
          <a
            draggable="false"
            href="?dashboard=bigGoals"
            aria-current={currentDashboard === "bigGoals" ? "page" : "none"}
            class={currentDashboard === "bigGoals" ? "outline" : ""}
            onclick={(e) => changeDashboard("bigGoals")}
          >
            Big Goals
          </a>
        </li>
        <li>
          <a
            draggable="false"
            href="?dashboard=leaderboards"
            aria-current={currentDashboard === "leaderboards" ? "page" : "none"}
            class={currentDashboard === "leaderboards" ? "outline" : ""}
            onclick={(e) => changeDashboard("leaderboards")}
          >
            Leaderboards
          </a>
        </li>
      </section>
    </ul>
  </section>

  <section
    aria-label="Options"
    id="portal-header-buttons"
    style="display: flex; flex-direction: column; gap: 0.5rem; margin-top: 1rem;"
  >
    <small>Options</small>
    <ul>
      <li>
          <a
            draggable="false"
            href="?dashboard=settings"
            aria-current={currentDashboard === "settings" ? "page" : "none"}
            class={currentDashboard === "settings" ? "outline" : ""}
            onclick={(e) => changeDashboard("settings")}
          >
            Settings
          </a></li>
    </ul>
  </section>
  </span>
</nav>

<style>
  #portal-sidebar-links {
    display: flex !important;
    flex-direction: column !important;
    justify-content:space-between !important;
    gap: 1rem !important;
    height: calc(100% - 6rem) !important;
  }
  
  .li-link {
    margin-bottom: 0.01rem !important;
  }
  section[aria-label="Links"] {
    margin-top: auto;
  }
  nav {
    padding: 1rem;
    text-align: left;
    height: 100%;
    overflow-y: auto;
    box-sizing: border-box;
    display: flex;
    justify-content: flex-start;
    flex-direction: column;
    align-items: stretch;
  }
  nav a {
    cursor: pointer;
    transition:
      border-color background-color 0.2s ease,
      color 0.2s ease;
    border: 1px solid transparent;
    user-select: none;
  }

  nav a:hover {
    border-color: var(--pico-primary-background);
    color: var(--pico-primary);
    text-decoration: none;
  }
  nav a.outline {
    background-color: var(--pico-text-selection-color);

    color: var(--pico-primary);
  }
</style>
