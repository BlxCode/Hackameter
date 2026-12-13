import { hackaMeterData, currentServer } from "./index.js";
const today = new Date();
const todayString = today.toISOString().split("T")[0];
const sevenDaysAgo = new Date(today);
sevenDaysAgo.setDate(today.getDate() - 7);
const sevenDaysAgoString = sevenDaysAgo.toISOString().split("T")[0];
const fourteenDaysAgo = new Date(today);
fourteenDaysAgo.setDate(today.getDate() - 14);
const fourteenDaysAgoString = fourteenDaysAgo.toISOString().split("T")[0];
const twentyOneDaysAgo = new Date(today);
twentyOneDaysAgo.setDate(today.getDate() - 21);
const twentyOneDaysAgoString = twentyOneDaysAgo.toISOString().split("T")[0];

const apiUrls = {
  dashboard: [
    "api/v1/users/{USER_ID}/stats?start_date=&end_date=&limit=1&features=&boundary_aware=true&total_seconds=false&no_ai_coding=false&test_param=false",
    "api/hackatime/v1/users/{USER_ID}?api_key={WAKATIME_API_KEY}",
    "api/v1/authenticated/streak",
    "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}",
    "api/hackatime/v1/users/{USER_ID}/statusbar/today?api_key={YOUR_SECRET_TOKEN}",
    "api/summary?start=&end=&user_id={USER_ID}",
    "api/v1/authenticated/hours?start_date={fourteenDaysAgoString}&end_date={sevenDaysAgoString}",
    "api/v1/authenticated/hours?start_date={twentyOneDaysAgoString}&end_date={fourteenDaysAgoString}",
    "api/v1/users/{USER_ID}/projects/details?since=2010-09-01&until={TODAY}",
  ],
  aboutUser: ["api/v1/authenticated/me"],
};
const stupidOutlierLists = {
  "api/v1/authenticated/me": { authorization: "Bearer {YOUR_SECRET_TOKEN}" },
  "api/v1/authenticated/streak": {
    authorization: "Bearer {YOUR_SECRET_TOKEN}",
  },
  "api/v1/authenticated/hours?start_date={fourteenDaysAgoString}&end_date={sevenDaysAgoString}":
    { authorization: "Bearer {YOUR_SECRET_TOKEN}" },
  "api/v1/authenticated/hours?start_date={twentyOneDaysAgoString}&end_date={fourteenDaysAgoString}":
    { authorization: "Bearer {YOUR_SECRET_TOKEN}" },
  "api/v1/users/{USER_ID}/projects/details?since=2010-09-01&until={TODAY}": {
    authorization: "Bearer {YOUR_SECRET_TOKEN}",
  },
};
export async function getApis(clientInfo, apiName) {
  if (
    clientInfo.userId &&
    clientInfo.userId !== "undefined" &&
    clientInfo.userId !== null
  ) {
    if (apiName) {
      async function fetchApiData(apiUrl) {
        const realApiUrl = apiUrl
          .replace("{USER_ID}", clientInfo.userId)
          .replace("{WAKATIME_API_KEY}", clientInfo.wakatimeApiKey)
          .replace("{YOUR_SECRET_TOKEN}", clientInfo.accessToken)
          .replace("{USER_ID}", clientInfo.userId)
          .replace("{fourteenDaysAgoString}", fourteenDaysAgoString)
          .replace("{sevenDaysAgoString}", sevenDaysAgoString)
          .replace("{twentyOneDaysAgoString}", twentyOneDaysAgoString)
          .replace("{TODAY}", todayString);
        let authorizationHeader = `Bearer ${clientInfo.wakatimeApiKey}`;

        if (stupidOutlierLists[apiUrl]) {
          if (stupidOutlierLists[apiUrl].authorization) {
            authorizationHeader = stupidOutlierLists[
              apiUrl
            ].authorization.replace(
              "{YOUR_SECRET_TOKEN}",
              clientInfo.accessToken,
            );
          }
        }
        return fetch("https://hackatime.hackclub.com/" + realApiUrl, {
          headers: {
            Authorization: authorizationHeader,
          },
        })
          .then((response) => {
            if (!response.ok) {
              console.error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
          })
          .then((data) => {
            return { status: "success", data: data };
          })
          .catch((error) => {
            return {
              status: "error",
              error: "Failed to fetch API data.",
              details: error.message,
            };
          });
      }
      const apiDataFetched = {};
      for (const apiUrl of apiUrls[apiName]) {
        const result = await fetchApiData(apiUrl);
        if (result.status == "success") {
          apiDataFetched[apiUrl] = result.data;
        } else {
          apiDataFetched[apiUrl] = {
            error: result.error,
            details: result.details,
          };
        }
      }

      if (apiName == "dashboard") {
        // also send hackameter data
        apiDataFetched["hackameter_data"] = hackaMeterData[
          clientInfo.userId
        ] || {
          joinedAt: new Date().toISOString(),

          points: 0,
          bigGoal: {},
        };

        if (hackaMeterData[clientInfo.userId]) {
          apiDataFetched["hackameter_data"] = hackaMeterData[clientInfo.userId];
          if (hackaMeterData[clientInfo.userId].bigGoal) {
            if (
              hackaMeterData[clientInfo.userId].bigGoal.name != "" &&
              hackaMeterData[clientInfo.userId].bigGoal.name != null &&
              hackaMeterData[clientInfo.userId].bigGoal.projects !== undefined
            ) {
              // assume that user has big goal
              console.log(
                "User has big goal set:",
                hackaMeterData[clientInfo.userId].bigGoal,
              );
              // get hackaMeterProjects
              async function getHackaMeterGoalAllProjects() {
                return fetch(
                  hackaMeterData[clientInfo.userId].bigGoal["projects"] == "𝓪𝔩𝓵"
                    ? `https://hackatime.hackclub.com/api/v1/users/my/stats?start_date=${hackaMeterData[clientInfo.userId].bigGoal["dateCreated"]}&end_date=${hackaMeterData[clientInfo.userId].bigGoal["date"]}&total_seconds=true`
                    : `https://hackatime.hackclub.com/api/v1/authenticated/projects?include_archived=false&projects=${hackaMeterData[clientInfo.userId].bigGoal["projects"].join(",")}&start=${new Date(hackaMeterData[clientInfo.userId].bigGoal["dateCreated"]).toISOString().split("T")[0]}&end=${new Date(hackaMeterData[clientInfo.userId].bigGoal["date"]).toISOString().split("T")[0]}`,
                  {
                    headers: {
                      Authorization: `Bearer ${clientInfo.accessToken}`,
                    },
                  },
                )
                  .then((response) => {
                    if (!response.ok) {
                      console.error(`HTTP error! status: ${response.status}`);
                    }
                    return response.json();
                  })
                  .then((data) => {
                    console.log("Data:", data);
                    return { status: "success", data: data };
                  })
                  .catch((error) => {
                    console.error("Error fetching API data:", error);
                    return {
                      status: "error",
                      error: "Failed to fetch API data.",
                      details: error.message,
                    };
                  });
              }
              const today = new Date();
              const todayString = today.toISOString().split("T")[0];
              console.log("todayString:", todayString);
              const tmrw = new Date(today);
              tmrw.setDate(today.getDate() + 1);
              const tmrwString = tmrw.toISOString().split("T")[0];
              async function getHackaMeterGoalALLProjectsToday() {
                return fetch(
                  hackaMeterData[clientInfo.userId].bigGoal["projects"] == "𝓪𝔩𝓵"
                    ? `https://hackatime.hackclub.com/api/v1/authenticated/hours?start_date=${todayString}&end_date=${new Date().toISOString().split("T")[0]}&total_seconds=true`
                    : `https://hackatime.hackclub.com/api/v1/authenticated/projects?include_archived=false&projects=${hackaMeterData[clientInfo.userId].bigGoal["projects"].join(",")}&start=${todayString}&end=${new Date().toISOString().split("T")[0]}`,
                  {
                    headers: {
                      Authorization: `Bearer ${clientInfo.accessToken}`,
                    },
                  },
                )
                  .then((response) => {
                    if (!response.ok) {
                      console.error(`HTTP error! status: ${response.status}`);
                    }
                    return response.json();
                  })
                  .then((data) => {
                    console.log(
                      "Data:",
                      data,
                      "sadfsadf:",
                      `https://hackatime.hackclub.com/api/v1/authenticated/projects?include_archived=false&projects=${hackaMeterData[clientInfo.userId].bigGoal["projects"].join(",")}&start=${todayString}&end=${new Date().toISOString().split("T")[0]}`,
                    );
                    return { status: "success", data: data };
                  })
                  .catch((error) => {
                    console.error("Error fetching API data:", error);
                    return {
                      status: "error",
                      error: "Failed to fetch API data.",
                      details: error.message,
                    };
                  });
              }

              // get hackaMeterGoalHours TOTAL
              const hackaMeterGoalAllProjects =
                await getHackaMeterGoalAllProjects();
              let hackaMeterGoalTotalHours = 0;
              console.log(
                "hackaMeterGoalAllProjects:",
                hackaMeterGoalAllProjects,
              );
              if (hackaMeterGoalAllProjects.status == "success") {
                if (hackaMeterGoalAllProjects.data["projects"] === undefined) {
                  if (
                    typeof hackaMeterGoalAllProjects.data["total_seconds"] ===
                    "number"
                  ) {
                    hackaMeterGoalTotalHours =
                      hackaMeterGoalAllProjects.data["total_seconds"] / 3600;
                  }
                } else {
                  if (hackaMeterGoalAllProjects.data.projects.length === 0) {
                    console.log("No projects found for the big goal.");
                  } else {
                    for (const project of hackaMeterGoalAllProjects.data
                      .projects) {
                      hackaMeterGoalTotalHours += project.total_seconds / 3600;
                    }
                  }
                }
                // check if big goal is expired
                const bigGoalDeadline = new Date(
                  hackaMeterData[clientInfo.userId].bigGoal["date"],
                );
                const currentDate = new Date();
                if (bigGoalDeadline < currentDate) {
                  // big goal is expired, reset it
                  apiDataFetched["hackameter_data"].bigGoal.expired = "true";
                } else {
                  apiDataFetched["hackameter_data"].bigGoal.expired = "false";
                  apiDataFetched["hackameter_data"].bigGoal.status = "active";
                }

                //check if big goal is completed

                if (
                  hackaMeterGoalTotalHours >=
                  hackaMeterData[clientInfo.userId].bigGoal["amount"]
                ) {
                  apiDataFetched["hackameter_data"].bigGoal.status =
                    "completed";
                }
              }

              // get today hours

              const hackaMeterGoalAllProjectsToday =
                await getHackaMeterGoalALLProjectsToday();
              let hackaMeterGoalTodayHours = 0;
              console.log(
                "hackaMeterGoalAllProjectsToday:",
                hackaMeterGoalAllProjectsToday,
              );
              if (hackaMeterGoalAllProjectsToday.status == "success") {
                if (
                  hackaMeterGoalAllProjectsToday.data["projects"] === undefined
                ) {
                  if (
                    typeof hackaMeterGoalAllProjectsToday.data[
                      "total_seconds"
                    ] === "number"
                  ) {
                    hackaMeterGoalTodayHours =
                      hackaMeterGoalAllProjectsToday.data["total_seconds"] /
                      3600;
                  }
                } else {
                  if (
                    hackaMeterGoalAllProjectsToday.data.projects.length === 0
                  ) {
                    console.log("No projects found for today.");
                  } else {
                    for (const project of hackaMeterGoalAllProjectsToday.data
                      .projects) {
                      hackaMeterGoalTodayHours += project.total_seconds / 3600;
                    }
                  }
                }
                apiDataFetched["hackameter_data"].bigGoal.todayHours =
                  hackaMeterGoalTodayHours.toFixed(1);
                console.log(
                  "hackaMeterGoalTodayHours:",
                  hackaMeterGoalTodayHours,
                  "for user:",
                  clientInfo.userId,
                );
              } else {
                console.log(
                  "Failed to fetch today's hours for the big goal.",
                  hackaMeterGoalAllProjectsToday.error,
                );
              }

              apiDataFetched["hackameter_data"].bigGoal.totalHours =
                hackaMeterGoalTotalHours.toFixed(1);
              console.log(
                "hackaMeterGoalTotalHours:",
                hackaMeterGoalTotalHours,
                "for user:",
                clientInfo.userId,
              );
            } else {
              console.log("User has no big goal set.");
            }
          }
        }

        // last 7 day horus
        hackaMeterData[clientInfo.userId].last7DaysHours =
          apiDataFetched[
            "api/hackatime/v1/users/current/stats/last_7_days?api_key={YOUR_SECRET_TOKEN}"
          ].data.total_seconds / 3600;
        // get username

        hackaMeterData[clientInfo.userId].username =
          apiDataFetched[
            "api/hackatime/v1/users/{USER_ID}?api_key={WAKATIME_API_KEY}"
          ].data.display_name;
        hackaMeterData[clientInfo.userId].photo =
          apiDataFetched[
            "api/hackatime/v1/users/{USER_ID}?api_key={WAKATIME_API_KEY}"
          ].data.photo;
        hackaMeterData[clientInfo.userId].currentStreak =
          apiDataFetched["api/v1/authenticated/streak"].streak_days;

let streakColor;
let streakBorderColor;
let isDarkMode = false; 
             if ( hackaMeterData[clientInfo.userId].currentStreak>= 60) {
          streakColor = isDarkMode ? "#182C46" : "#E5F0FC";
          streakBorderColor = isDarkMode ? "#315578" : "#A9C8EB";
        } else if (hackaMeterData[clientInfo.userId].currentStreak >= 30) {
          streakColor = isDarkMode ? "#453510" : "#FFF4D6";
          streakBorderColor = isDarkMode ? "#796027" : "#E8CB83";
        } else if (hackaMeterData[clientInfo.userId].currentStreak >= 14) {
          streakColor = isDarkMode ? "#30204B" : "#F1E9FC";
          streakBorderColor = isDarkMode ? "#594078" : "#CBB5E8";
        } else if (hackaMeterData[clientInfo.userId].currentStreak >= 7) {
          streakColor = isDarkMode ? "#421D19" : "#FCEAE7";
          streakBorderColor = isDarkMode ? "#78372C" : "#E9B6AD";
        } else if (hackaMeterData[clientInfo.userId].currentStreak >= 5) {
          streakColor = isDarkMode ? "#392719" : "#F9EEE3";
          streakBorderColor = isDarkMode ? "#704526" : "#E2C1A0";
        } else {
          streakColor = isDarkMode ? "#263B2D" : "#E8F5EB";
          streakBorderColor = isDarkMode ? "#426B4C" : "#B2D7BA";
        }
        apiDataFetched["streakColor"] = streakColor;
        apiDataFetched["streakBorderColor"] = streakBorderColor;
      } else if (apiName == "aboutUser") {
        hackaMeterData[clientInfo.userId].email =
          apiDataFetched["api/v1/authenticated/me"].emails[0];
      }

      return {
        status: "success",
        data: apiDataFetched,
      };
    } else {
      return {
        status: "bruh",
        error: "User info is not defined or invalid.",
      };
    }
  }
}
