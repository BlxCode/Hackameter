<script module>
  console.log("Initializing socket connection...");
  import { dev } from "$app/env";
  import { v4 as uuidv4 } from "uuid";
  import Sidebar from "./sidebar.svelte";
  import Header from "./header.svelte";
  import Dashboard from "./dashboard.svelte";
  import Achievements from "./achievements.svelte";
  import NewBigGoals from "./newBigGoals.svelte";
  let menuClicked = $state(false);
  import ApiRequests from "./apiRequests.svelte";
  import { socket } from "./initiateSocket.svelte";
  import { connected } from "./initiateSocket.svelte";
  import BigGoals from "./biggoals.svelte";
  import Settings from "./settings.svelte";
  import Leaderboards from "./leaderboards.svelte";
  import Projects from "./projects.svelte";
  import DailyQuests from "./dailyQuests.svelte";
  import DailySpin from "./dailySpin.svelte";
  import DailySpinRewardsPopup from "./dailySpinRewardsPopup.svelte";

  export const authenticated = $state({ value: false });
  export const hackatimeData = $state({
    data: [],
    simpleData: [],
    apiRequests: [],
  });
  // socket init
  console.log("Mounting socket connection...");

  // AUTHENTICATOR
  socket.on("auth_response", (data) => {
    if (data.success) {
      console.log("Authentication successful");

      authenticated.value = true;

      //make extra api requests
      apiRequest("aboutUser");
    } else {
      authenticated.value = false;
      console.error("Authentication failed:", data.error);
      if (
        data.error == "Invalid login token" ||
        data.error == "Failed to decrypt the login token"
      ) {
        sessionStorage.setItem(
          "failedLoginTokenTimes",
          Number(sessionStorage.getItem("failedLoginTokenTimes") || 0) + 1,
        );
        sessionStorage.removeItem("loginToken");
        location.reload();
      }
      if (
        sessionStorage.getItem("failedLoginTokenTimes") &&
        Number(sessionStorage.getItem("failedLoginTokenTimes")) > 3
      ) {
        sessionStorage.removeItem("loginToken");
        sessionStorage.removeItem("failedLoginTokenTimes");
        alert(
          "Your login token has failed to authenticate multiple times. Please tell me via slack or smth. this bug shouldn't be encountered.",
        );
        location.reload();
      }
    }
  });

  socket.on("disconnect", () => {
    console.log("Disconnected from server");
  });

  // API
  export async function apiRequest(apiName = "dashboard", callback = null) {
    const apiId = uuidv4();

    if (!authenticated.value) {
      console.error("User is not authenticated.");

      hackatimeData.apiRequests[apiId] = {
        status: "error",
        success: false,
        error: "Not authenticated",
      };

      if (callback) callback(apiId);
      return apiId;
    }

    hackatimeData.apiRequests[apiId] = {
      status: "pending",
    };

    return new Promise((resolve) => {
      socket.once(`api_response${apiId}`, (response) => {
        hackatimeData.apiRequests[apiId] = {
          status: response.success ? "success" : "error",
          success: response.success,
          error: response.success ? undefined : response.error,
        };

        if (response.success) {
          hackatimeData.data[apiId] = response.data;
        }

        if (callback) callback(apiId);

        resolve(apiId);
      });

      socket.emit("api_request", {
        id: apiId,
        apiName: apiName,
      });
    });
  }


  const Dashboards = {
    overview: Dashboard,

    achievements: Achievements,
    bigGoals: BigGoals,
    settings: Settings,
    leaderboards: Leaderboards,
    projects: Projects,
    dailyQuests: DailyQuests,
    dailySpin: DailySpin,
  };
export const popupCurrentlyShown = $state({ data: false });
const Popups = {
    newBigGoals: NewBigGoals,
    dailySpinRewards: DailySpinRewardsPopup,
  };
  export const dashboardCurrentlyShown = $state({ data: "overview" });
  let currentDashboard = $state("overview");
  let currentPopup = $state(false);
  let DashboardToRender = $derived(Dashboards[currentDashboard]);
  let PopupToRender = $derived(Popups[popupCurrentlyShown.data]);
  function changeDashboard(page) {
    if (Dashboards[page]) {
      console.log("Changing dashboard to:", page);
      currentDashboard = page;
      dashboardCurrentlyShown.data = page;
      menuClicked = false;
    }
  }
  function changePopup(popup) {
    if (popupCurrentlyShown.data === popup) {
      popupCurrentlyShown.data = false;
      currentPopup = false;
    } else {
      popupCurrentlyShown.data = popup;
      currentPopup = popup;
    }
  }
  // responsive stuff
</script>

<dialog
  style="z-index: 1000;"
  open={!connected.value}
  id="dialog"
  role="dialog"
>
  <strong>Server has failed to connect. Notes: {socket}</strong>
</dialog>
<span animation:fade hidden={!popupCurrentlyShown.data} id="popup-container" style="overflow-x:none;">
<article class="secondary" id="popups">
<button style="--pico-primary-background: oklch(0.55 0.2 25); --pico-primary-border: oklch(0.55 0.2 25); --pico-primary-hover-background: oklch(0.48 0.2 25); --pico-primary-hover-border: oklch(0.48 0.2 25);"id="closeButton" onclick={() => { popupCurrentlyShown.data = false; changePopup(false) }}>×</button>
  <span>
    <PopupToRender bind:changePopup bind:currentPopup />
  </span>
</article>
  <div id="backdrop" aria-role="button" tabindex="0" onclick = {() => { popupCurrentlyShown.data = false; changePopup(false) }}></div>
</span>
<div id="portal-container">
  <header style="padding: 0.5rem;" id="top">
    <Header bind:menuClicked />
  </header>
  <aside style="display: {menuClicked ? 'block' : 'none'};">
    <Sidebar bind:changeDashboard bind:currentDashboard />
  </aside>
  <main>
    <DashboardToRender bind:changePopup bind:currentPopup />
  </main>
</div>
<ApiRequests />

<style>
  @media (width <= 1000px) {
    aside {
      display: none;
      position: fixed;
      top: 90px;
      left: 0.5rem;
      border-top: 1px solid var(--pico-secondary-border);

      width: 250px;
      height: calc(100vh - 90px + 0.1rem);
      box-shadow: 2rem 0 1rem rgba(0, 0, 0, 0.1);
    }

    #portal-container {
      grid-template-areas:
        "header header"
        "content content"
        "footer footer" !important;
    }
    main {
      padding-left: 0.25rem;
      padding-right: 0.25rem;
    }
  }
  @media (width > 1000px) {
    aside {
      display: block !important;
    }
    main {
      padding-left: 5%;
      padding-right: 5%;
    }
  }
#closeButton{
  position:fixed;
  top:0.5rem;
  right:0.5rem;
  z-index:10000;
  width: 3rem;
  height: 3rem;
}
  #popups {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 75vw;
    height: 75vh;
    z-index: 9999;
    overflow-y: auto;
  }
  #backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.75);
    z-index: 999;

  }
  #portal-container {
    overflow: hidden;
    padding-top: 0;
    display: grid;
    height: 100vh;
    width: 100vw;
    grid-template-areas:
      "header header"
      "menu content"
      "footer footer";
    grid-template-columns: 260px 4fr;
    grid-template-rows: auto 1fr auto;
    gap: 0;
    font-family: "Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif !important;
  }

  aside {
    background-color: var(--pico-background-color);
    grid-area: menu;
    border-right: 1px solid var(--pico-secondary-border);
    display: block;
    padding: 0.25rem;
    z-index: 99;
  }
  header {
    grid-area: header;
    padding: 0.25rem;
    border-bottom: 1px solid var(--pico-secondary-border);
  }
  main {
    overflow-y: auto;
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
    overflow-x: hidden;
    grid-area: content;
  }
</style>
