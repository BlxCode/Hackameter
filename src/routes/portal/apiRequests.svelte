<script module>
  import {
    hackatimeData,
    apiRequest,
    authenticated,
    dashboardCurrentlyShown,
  } from "./main.svelte";
  import { socket } from "./initiateSocket.svelte";
  import { dev } from "$app/env";
  let apisAllFetched = $state(false);
  export const apisFetched = $state({
    dashboard: false,
  });
  socket.on("auth_response", (data) => {

    if (data.success) {
      setTimeout( ()=>{
       
      apiRequest("dashboard").then((apiId) => {
        console.log("API request sent with ID:", apiId);
        if (apiId) {
          if (hackatimeData.apiRequests[apiId].success) {
            apisFetched.dashboard = true;
          console.log("toltal time:", hackatimeData.data[apiId]);
            hackatimeData.simpleData["totalTime"] =
              hackatimeData.data[apiId][
                "api/v1/users/{USER_ID}/stats?start_date=&end_date=&limit=1&features=&boundary_aware=true&total_seconds=false&no_ai_coding=false&test_param=false"
              ].data.total_seconds;
              hackatimeData.simpleData["allProjects"] =
              hackatimeData.data[apiId][
                "api/v1/users/{USER_ID}/projects/details?since=2010-09-01&until={TODAY}"
              ].projects;
              hackatimeData.simpleData["topProject"] =
              hackatimeData.data[apiId][
                "api/v1/users/{USER_ID}/projects/details?since=2010-09-01&until={TODAY}"
              ].projects[0].name;
              hackatimeData.simpleData["topProjectTime"] =
              hackatimeData.data[apiId][
                "api/v1/users/{USER_ID}/projects/details?since=2010-09-01&until={TODAY}"
              ].projects[0].total_seconds;

            hackatimeData.simpleData["userName"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/{USER_ID}?api_key={WAKATIME_API_KEY}"
              ].data.display_name;

            hackatimeData.simpleData["photo"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/{USER_ID}?api_key={WAKATIME_API_KEY}"
              ].data.photo;

            hackatimeData.simpleData["streak"] =
              hackatimeData.data[apiId][
                "api/v1/authenticated/streak"
              ].streak_days;

            hackatimeData.simpleData["last7DaysAverage"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}"
              ].data.daily_average;

            hackatimeData.simpleData["last7DaysTotal"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}"
              ].data.total_seconds;

            hackatimeData.simpleData["last7DaysProjects"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}"
              ].data.projects;
            // get top project last 7 days
            hackatimeData.simpleData["last7DaysTopProject"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}"
              ].data.projects[0].name;
              hackatimeData.simpleData["last7DaysTopProjectTime"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}"
              ].data.projects[0].total_seconds;
            hackatimeData.simpleData["last7DaysCategories"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}"
              ].data.categories;

            hackatimeData.simpleData["last7DaysLanguages"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}"
              ].data.languages;

            hackatimeData.simpleData["last7DaysEditors"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}"
              ].data.editors;

            hackatimeData.simpleData["todayTime"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/{USER_ID}/statusbar/today?api_key={YOUR_SECRET_TOKEN}"
              ].data.grand_total.total_seconds;

            hackatimeData.simpleData["todayGoalTarget"] =
              hackatimeData.data[apiId][
                "api/hackatime/v1/users/{USER_ID}/statusbar/today?api_key={YOUR_SECRET_TOKEN}"
              ].data.goal.target_seconds;

            hackatimeData.simpleData["lastWeekHours"] =
              hackatimeData.data[apiId][
                "api/v1/authenticated/hours?start_date={fourteenDaysAgoString}&end_date={sevenDaysAgoString}"
              ].total_seconds;

            hackatimeData.simpleData["twoWeeksAgoHours"] =
              hackatimeData.data[apiId][
                "api/v1/authenticated/hours?start_date={twentyOneDaysAgoString}&end_date={fourteenDaysAgoString}"
              ].total_seconds;
              hackatimeData["customData"] =
              hackatimeData.data[apiId]["hackameter_data"] || {
                joinedAt: new Date().now(),
                points: 0,
                bigGoal: {},
              };


              hackatimeData.simpleData["last3WeeksAverage"] =
              (hackatimeData.simpleData["last7DaysTotal"] +
                hackatimeData.simpleData["lastWeekHours"] +
                hackatimeData.simpleData["twoWeeksAgoHours"]) /
              3;
              // get simple projects all eeee

              for(const project of hackatimeData.data[apiId]["api/v1/users/{USER_ID}/projects/details?since=2010-09-01&until={TODAY}"].projects) {
                if(!hackatimeData.simpleData["projects"]) {
                  hackatimeData.simpleData["projects"] = [];
                }
                hackatimeData.simpleData["projects"].push({
                  name: project.name,
                  total_seconds: project.total_seconds,
                });
              }


              // get big goal status
           

            // get trend

            const thisWeekTotal = hackatimeData.simpleData.last7DaysTotal;
            const lastWeekTotal = hackatimeData.simpleData.lastWeekHours;
            const twoWeeksAgoTotal = hackatimeData.simpleData.twoWeeksAgoHours;
            const lastWeeksAverage = (lastWeekTotal + twoWeeksAgoTotal) / 2;
            const increaseOrDecrease = thisWeekTotal - lastWeeksAverage;
            console.log("thisWeekTotal:", thisWeekTotal);
            console.log("lastWeekTotal:", lastWeekTotal);
            console.log("twoWeeksAgoTotal:", twoWeeksAgoTotal);
            let trend = "No data available";
            if (lastWeeksAverage > 0) {
              trend = Math.abs(
                (thisWeekTotal - lastWeeksAverage) / lastWeeksAverage,
              );
              trend = trend * 100;
              trend = trend.toFixed(1);
              console.log("trend:", trend);
            }
            hackatimeData.simpleData["weeklyTrend"] = trend;
            hackatimeData.simpleData["weeklyTrendIncreaseOrDecrease"] =
              increaseOrDecrease > 0
                ? "increase"
                : increaseOrDecrease < 0
                  ? "decrease"
                  : "no change";

            apisAllFetched = true;
          } else {
            console.error(
              "API request failed:",
              hackatimeData.apiRequests[apiId].error,
            );
            location.reload();
          }
        }
      });

    },200);

    }
  });
</script>
