// leaderboards
/*

# how this should work:
## step 1: get all users from database


## step 2: for each user get their total points, and request hours from hackatime api for the past 7 days. and also get friends


## step 3: sort users by points and hours, and return the top 10 users for each leaderboard

## step 4: return the leaderboards to the client

## step 5, repeat (tho do this staggered every 30 minutes, it'll load a different leaderboard. so each leaderboard will be updated every 60 minutes guarenteed.)


*/
import { hackaMeterData } from "./index.js";
export let leaderboards = {
  points: {},
  hours: {},
};
export function checkLeaderboards(lb) {
  if (lb === "points") {
    leaderboards.points = {};
    for (const [key, value] of Object.entries(hackaMeterData)) {
      leaderboards.points[key] = {
        value: value.points,
        username: value.username,
        photo: value.photo,
        streak: value.currentStreak || 0,
      };
      // also check if other lb has same streak
      if (leaderboards.hours[key]) {
        leaderboards.hours[key].streak = value.currentStreak || 0;
      }
    }
    let allPointsValues = [];
    for (const [key, data] of Object.entries(leaderboards.points)) {
      allPointsValues.push({
        key: key,
        value: Number(data.value),
      });
    }
    allPointsValues.sort((a, b) => b.value - a.value);

    let newPointsLeaderboard = {};
    for (const entry of allPointsValues.slice(0, 10)) {
      newPointsLeaderboard[`user_${entry.key}`] = leaderboards.points[entry.key];
    }
    leaderboards.points = newPointsLeaderboard;
    let rank = 1;
    for (const data of Object.values(leaderboards.points)) {
      data.rank = rank++;
    }
  } else if (lb === "hours") {
    leaderboards.hours = {};
    for (const [key, value] of Object.entries(hackaMeterData)) {
      leaderboards.hours[key] = {
        value: value.last7DaysHours,
        username: value.username,
        photo: value.photo,
        streak: value.currentStreak || 0,
      };
      //also double check other lb's streaks are updated too
      if (leaderboards.points[key]) {
        leaderboards.points[key].streak = value.currentStreak || 0;
      }
    }
   let allHoursValues = [];

for (const [key, data] of Object.entries(leaderboards.hours)) {
    allHoursValues.push({
        key: key,
        value: Number(data.value)
    });
}

allHoursValues.sort((a, b) => b.value - a.value);

let newHoursLeaderboard = {};

for (const entry of allHoursValues.slice(0, 10)) {
    newHoursLeaderboard[`user_${entry.key}`] = leaderboards.hours[entry.key];
}

leaderboards.hours = newHoursLeaderboard;

console.log("SORTED:", Object.entries(leaderboards.hours));
let rank = 1;
for(const data of Object.values(leaderboards.hours)) {
  rank++
data.rank = rank;
}

    console.log("leaderboards.hours updated:", leaderboards.hours);
    console.log(
      Object.entries(leaderboards.hours)
        .sort((a, b) => { return b[1].value - a[1].value; })
        .slice(0, 10),
    );
    console.log(Object.entries(leaderboards.hours)[0][1].value);
    console.log(Object.entries(leaderboards.hours)[1][1].value);
    console.log(Object.entries(leaderboards.points)[0][1].value);
    console.log(Object.entries(leaderboards.points)[1][1].value);
  }
}
setTimeout(() => {
  if (hackaMeterData) {
    checkLeaderboards("points");
    checkLeaderboards("hours");
  } else {
    setTimeout(() => {
      if (hackaMeterData) {
        checkLeaderboards("points");
        checkLeaderboards("hours");
      } else {
        console.log(
          "hackaMeterData not loaded yet, leaderboards will be empty for now.",
        );
      }
    }, 1000);
  }
}, 1000);
setInterval(
  () => {
    checkLeaderboards("points");
  },
  30 * 60 * 1000,
);
setTimeout(
  () => {
    setInterval(
      () => {
        checkLeaderboards("hours");
      },
      30 * 60 * 1000,
    );
  },
  15 * 60 * 1000,
);
