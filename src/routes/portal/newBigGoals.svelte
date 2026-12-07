<script>
  import { hackatimeData } from "./main.svelte";
  import { socket } from "./initiateSocket.svelte";
  let { changePopup, currentPopup } = $props();
  let disableButton = $state(false);
  let isNoProjectsSelected = $state(false);
  let selectedProjects = $state(
    hackatimeData.simpleData.projects.map((p) => p.name),
  );

  function seeIfAllProjectsSelected() {
    if (
      selectedProjects.length === hackatimeData.simpleData.projects.length &&
      hackatimeData.simpleData.projects.length > 0
    ) {
      return true;
    } else {
      return false;
    }
  }
  function attemptCreateBigGoal() {
    const goalInputs = {
      name: document.getElementById("goalName"),
      description: document.getElementById("goalDescription"),
      amount: document.getElementById("goalAmount"),
      date: document.getElementById("date"),
    
    };
    const goalInfo = {
      name: goalInputs.name.value,
      description: goalInputs.description.value,
      amount: goalInputs.amount.value,
      date: goalInputs.date.value,
      projects: (seeIfAllProjectsSelected()) ? "𝓪𝔩𝓵" : selectedProjects,
    };
    let valid = true;
    const goalRequirements = {
      name: { required: true, minLength: 3, maxLength: 16 },
      description: { required: false, maxLength: 40 },
      amount: { required: true, min: 1, max: 5000 },
      date: { required: true },
      projects: { required: true },
    };

    for (const input in goalInfo) {
      checkInputs(input);
    }

    if (selectedProjects.length === 0) {
      valid = false;
      alert("Please select at least one project for your Big Goal.");
      isNoProjectsSelected = true;
    } else {
      isNoProjectsSelected = false;
    }
    if (valid) {
      goalInfo.dateCreated = new Date().toISOString().split("T")[0];
      console.log("Creating Big Goal with info:", goalInfo);
      console.log("Selected Projects:", goalInfo.projects);
      socket.emit("createBigGoal", goalInfo);
      disableButton = true;
      socket.once("createBigGoalResponse", (response) => {
        if (response.success) {
          console.log("Big Goal created successfully!");
          alert("Big Goal created successfully!");
          
          changePopup(false);
          currentPopup = false;
          hackatimeData.customData.bigGoals = {
            name: goalInfo.name,
            description: goalInfo.description,
            amount: goalInfo.amount,
            date: goalInfo.date,
            projects: (seeIfAllProjectsSelected()) ? "𝓪𝔩𝓵" : selectedProjects,
          };
          
          alert("Reloading page to update Big Goal information...");
          location.reload();
        } else {
          console.log("Error creating Big Goal: " + response.message);
          alert("Error creating Big Goal: " + response.message);
        }
      });
    }


    function checkInputs(input) {
      console.log(input, "input");
      if(  input == "name" || input == "amount"){
      if (
        goalInfo[input].length < goalRequirements[input].minLength ||
        goalInfo[input].length > goalRequirements[input].maxLength ||
        goalInfo[input] < goalRequirements[input].min ||
        goalInfo[input] > goalRequirements[input].max
      ) {
        valid = false;
        goalInputs[input].ariaInvalid = "true";
      } else {
        goalInputs[input].ariaInvalid = "false";
      }
    }
      if (goalRequirements[input].required && !goalInfo[input]) {
        goalInputs[input].ariaInvalid = "true";
        valid = false;

        // check if before date is before today
      } else {
        if (goalInfo.date) {
          const date = new Date(goalInfo.date);
          console.log(date.getTime(), "date");
          const today = new Date();
          console.log(today.getTime(), "today");
          console.log(date.getTime() > today.getTime(), "date > today");
          if (date.getTime() < today.getTime()) {
            goalInputs.date.ariaInvalid = "true";
            valid = false;
          } else {
            goalInputs.date.ariaInvalid = "false";
          }
        }
      }
    }
  }
</script>

<div
  style="padding:1rem; text-align:center; width:100%; padding-left:1.5rem; padding-right:1.5rem;"
>
  <h2>Create New Big Goal!</h2>
  <br />
  <p>
    Info: Goals should be SMART (Specific, Measurable, Achievable, Relevant,
    Time-bound). <br />

    Note: You can only have 1 active big goal at a time. If you want to create a
    new one, you must complete or delete your current one.
  </p>
  <br />
  <form>
    <div
      style="display:flex; flex-direction: row; row-gap: 0.05rem; column-gap: 0.4rem; flex-wrap: wrap; margin:auto; max-width:45.5rem; justify-content:center; text-align:center;"
    >
      <label for="goalName" data-tooltip="Must be between 3 and 16 characters" style="max-width:10rem;">
        Goal Name*
        <input
          id="goalName"
          type="text"
          name="goalName"
          placeholder="My Goal"
          maxlength="16"
          required
        />
      </label>
      <label for="goalDescription" style="max-width:40rem;">
        Goal Short Description
        <input
          id="goalDescription"
          type="text"
          name="goalDescription"
          placeholder="Very good goal!"
          maxlength="40"
        />
      </label>
    </div>
    <div
      style="display:flex; flex-direction: row; row-gap: 0.05rem; column-gap: 0.4rem; flex-wrap: wrap; margin:auto; max-width:45.5rem; justify-content:center; text-align:center;"
    >
      <p style="margin:auto 1rem; padding:auto;">I want to code</p>
      <label for="goalAmount" style="max-width:7.5rem;">
        Amount*
        <input
          id="goalAmount"
          type="number"
          name="goalAmount"
          placeholder="67"
          max="5000"
          min="1"
          required
        />
      </label>

      <p style="margin:auto 1rem; padding:auto;">hours before</p>
      <label
        for="date"
        style="max-width:12rem;"
        data-tooltip="The date by which you want to achieve your goal (Must be at least one day in the future)"
      >
        Date*
        <input id="date" type="date" name="date" required />
      </label>
    </div>
    <div
      style="display:flex; flex-direction: row; row-gap: 0.05rem; column-gap: 0.4rem; flex-wrap: wrap; margin:auto; max-width:45.5rem; justify-content:center; text-align:center;"
    ></div>

    <p>For project(s):</p>
    <br />
    <fieldset
      id="projects"
      style="max-width:35rem; margin:auto; min-width: 25rem; "
    >
      <details>
        <summary
          style="cursor:pointer; user-select:none;"
          data-tooltip="Selected Projects: {(seeIfAllProjectsSelected()) ? 'All' : selectedProjects.length > 0
            ? selectedProjects.length > 3
              ? selectedProjects.slice(0, 3).join(', ') + '...'
              : selectedProjects.join(', ')
            : 'None'}">Choose Specific Projects</summary
      >
        <input type="search" placeholder="Search Projects..." oninput={(e) => {
          const searchTerm = e.target.value.toLowerCase();
          const projectLabels = document.querySelectorAll('#projects label');
          projectLabels.forEach(label => {
            const projectName = label.querySelector('span').textContent.toLowerCase();
            if (projectName.includes(searchTerm)) {
              label.style.display = 'flex';
            } else {
              label.style.display = 'none';
            }
          });
        }} />
        {#each hackatimeData.simpleData.projects as project}
          <label
            for={project.name}
            style="display:flex; justify-content:space-between; gap:1rem; width:100%; padding:0.5rem; border:1px solid var(--color-border); border-radius:0.5rem; margin-bottom:0.5rem;"
          >
            <span>
              <input
                type="checkbox"
                name="projects"
                id={project.name}
                value={project.name}
                checked={selectedProjects.includes(project.name)}
                aria-invalid={isNoProjectsSelected}
                onchange={(event) => {
                  if (event.currentTarget.checked) {
                    selectedProjects = [...selectedProjects, project.name];
                  } else {
                    selectedProjects = selectedProjects.filter(
                      (p) => p !== project.name,
                    );
                  }
                }}
              />

              {project.name.length > 16
                ? project.name.slice(0, 16) + "..."
                : project.name}
            </span>

            <span>
              ({(project.total_seconds / 3600).toFixed(2)} hours already)
            </span>
          </label>
        {/each}
      </details>
    </fieldset>
    <button
      type="button"
      onclick={attemptCreateBigGoal}
      disabled={disableButton}
      aria-busy={disableButton}
      style="margin-top:1rem;">Create Goal</button
    >
  </form>
</div>

<style>
  label {
    user-select: none !important;
  }
</style>
