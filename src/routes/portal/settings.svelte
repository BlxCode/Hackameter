<script>
  import AccountSettings from "./settingsPages/account.svelte";
  import NotificationSettings from "./settingsPages/notifications.svelte";
  import ProfileSettings from "./settingsPages/profile.svelte";
  const settingsPages = {
    account: AccountSettings,
    notifications: NotificationSettings,
    profile: ProfileSettings,
  };
  let CurrentSettingsPage = $state("profile");
  let SettingsPage = $derived(settingsPages[CurrentSettingsPage]);
</script>

<h2 style="margin: 2rem;">Settings</h2>
<div>
    <article>

  <nav>

    <button
      onclick={() => (CurrentSettingsPage = "profile")}
      class={CurrentSettingsPage === "profile" ? "primary" : "secondary"}
    >
      Profile
    </button>

    <button
      onclick={() => (CurrentSettingsPage = "notifications")}
      class={CurrentSettingsPage === "notifications" ? "primary" : "secondary"}
    >
      Notifications
    </button>
    <button
      onclick={() => (CurrentSettingsPage = "account")}
      class={CurrentSettingsPage === "account" ? "primary" : "secondary"}
    >
      HackaMeter Account
    </button>
  </nav>
      </article>

  <main>
    <SettingsPage />
  </main>
</div>

<style>

  div {
    display: grid;
    grid-template-columns: 250px 4fr;
    height: fit-content;
  }
   article {
    position: sticky;
    top: 5rem;

   
  }
  
  nav {
   text-align: left;
    height: fit-content;
    overflow-y: auto;
    box-sizing: border-box;
    display: flex;
    justify-content: flex-start;
    flex-direction: column;
    align-items: stretch;
  }
@media (width <= 1000px) {
    div {
      grid-template-columns: 1fr;
      grid-template-rows: 1fr 4fr;
    }
    nav {
      display: flex;
      justify-content: center;
      align-items: center;
      flex-direction: row;
      gap: 1rem;
    }
    article{
            
        position: sticky;
        top: 0;
        width:fit-content;
        text-align: center;
        margin: 0 auto;
    }
  }
 
  main {
    padding: 1rem;
    overflow-y: auto;
    height: fit-content;
  }
</style>
