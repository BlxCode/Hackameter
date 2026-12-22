import { Server } from "socket.io";
import { encryptToken } from "./hackatimeTokenEncryption.js";
import { claimBigGoalPoints } from "./claimBigGoalPoints.js";
import fs from "fs";
import { getApis } from "./allApiRequirements.js";
import { createBigGoal } from "./createBigGoal.js";
import {doStuffAbtLbRequests} from "./doStuffAbtLbRequests.js";
import { getDailySpinData, claimDailySpin } from "./dailySpin.js";
import "dotenv/config";
console.log("Starting server...");
const currentServer = process.env.CURRENT_SERVER;

console.log("Starting server to recieve EU server connections...");

let apisFetchedLastHalfMinute = {};

const server = new Server({
  path: "/hackameter/",
  cors: {
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://hackameter.blxm.me",
      "https://test-api.blxm.me",
      "https://hackameter-git-main-blxcodes-projects.vercel.app/",
      "https://hackameter.vercel.app",
      "http://192.168.0.17:5173",
    ],
  },
});
let currUsers = 0;
let hackaMeterData = {};
if (currentServer == "NA") {
  hackaMeterData = JSON.parse(fs.readFileSync("./hkmData.json", "utf8"));
  setInterval(() => {
    fs.writeFileSync("./hkmData.json", JSON.stringify(hackaMeterData, null, 2));
    hackaMeterData = JSON.parse(fs.readFileSync("./hkmData.json", "utf8"));
  }, 60000);
}

function initHackaMeterDataForUser(userId, email) {
  if (!hackaMeterData[userId]) {
    hackaMeterData[userId] = {
      joinedAt: Date.now(),
      points: 0,
      bigGoal: {},
      email: email,
      achievements: {},
      friends: [],
      settings: {},
    };
  } else {
    // check for missing things
    if (!hackaMeterData[userId].joinedAt) {
      hackaMeterData[userId].joinedAt = Date.now();
    }
    if (!hackaMeterData[userId].points) {
      hackaMeterData[userId].points = 0;
    }
    if (!hackaMeterData[userId].bigGoal) {
      hackaMeterData[userId].bigGoal = {};
    }
    if (!hackaMeterData[userId].email) {
      hackaMeterData[userId].email = email;
    }
    if (!hackaMeterData[userId].achievements) {
      hackaMeterData[userId].achievements = {};
    }
    if (!hackaMeterData[userId].friends) {
      hackaMeterData[userId].friends = [];
    }
    if (!hackaMeterData[userId].settings) {
      hackaMeterData[userId].settings = {};
    }
  }
}

server.on("connection", (socket) => {
  let accessToken = null;
  let loginToken = null;
  let userId = null;
  let slackId = null;
  let wakatimeApiKey = null;
  socket.emit("alert", "Welcome to the HackaMeter!");
  console.log("a user connected", socket.id);
  console.log("ip:", socket.handshake.address);

  currUsers++;
  console.log("current users:", currUsers);

  // auth coming in from client handeling
  socket.on("auth", async (msg) => {
    console.log("Received auth message from:", socket.id);

    if (!msg?.code || !msg?.uri) {
      socket.emit("auth_response", {
        error: "Missing authorization code or redirect URI",
        success: false,
      });
      return;
    }

    try {
      const tokenResponse = await fetch(
        "https://hackatime.hackclub.com/oauth/token",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            client_id: process.env.HACKATIME_UID,
            code: msg.code,
            redirect_uri: msg.uri,
            grant_type: "authorization_code",
            client_secret: process.env.HACKATIME_SECRET,
          }),
        },
      );
      const tokenData = await tokenResponse.json();
      if (tokenData.error) {
        console.error("Error in response from HackaTime:", tokenData);
        socket.emit("auth_response", {
          error: tokenData.error,
          success: false,
        });
        return;
      }

      if (!tokenData.access_token || tokenData.token_type !== "Bearer") {
        console.error("Unexpected token response from HackaTime:", tokenData);
        socket.emit("auth_response", {
          error: "Access token is missing or invalid",
          success: false,
        });
        return;
      }

      accessToken = tokenData.access_token;

      const userResponse = await fetch(
        "https://hackatime.hackclub.com/api/v1/authenticated/me",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );
      const userData = await userResponse.json();

      if (!userResponse.ok || userData.error || !userData.id) {
        console.error("Error fetching user data from HackaTime:", userData);
        socket.emit("auth_response", {
          error: userData.error || "Unexpected response from HackaTime",
          success: false,
        });
        return;
      }

      userId = userData.id;
      slackId = userData.slack_id;
      const email = userData.emails?.[0] ?? userData.email;

      initHackaMeterDataForUser(userId, email);

      const keyResponse = await fetch(
        "https://hackatime.hackclub.com/api/v1/authenticated/api_keys",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );
      const keyData = await keyResponse.json();
      wakatimeApiKey = keyData?.token;

      if (!wakatimeApiKey) {
        console.error("No WakaTime API keys found for the user.");
        socket.emit("auth_response", {
          error: "No WakaTime API keys found for the user.",
          success: false,
        });
        return;
      }

      console.log("Successfully authenticated user:", userId);
      socket.emit("auth_response", {
        success: true,
      });
    } catch (error) {
      console.error("Error during HackaTime authentication:", error);
      socket.emit("auth_response", {
        error: "Failed to authenticate with HackaTime",
        success: false,
      });
    }
  });
  socket.on("api_request", (msg) => {
    if (!accessToken || !userId || !wakatimeApiKey) {
      console.error("No access token available for API request.");
      socket.emit("api_response", {
        error: "No access token available",
        success: false,
      });
      return;
    } else {
      console.log("Received API request for user:", userId, "ID:", userId);
      const clientInfo = {
        userId: userId,
        accessToken: accessToken,
        slackId: slackId,
        wakatimeApiKey: wakatimeApiKey,
      };
      apisFetchedLastHalfMinute[userId] ??= {};
      apisFetchedLastHalfMinute[userId][msg.apiName] ??= null;
      // rate limit api
      if (
        (apisFetchedLastHalfMinute[userId][msg.apiName] != undefined &&
          apisFetchedLastHalfMinute[userId][msg.apiName] != null &&
          apisFetchedLastHalfMinute[userId][msg.apiName] &&
          Date.now() -
            apisFetchedLastHalfMinute[userId][msg.apiName].apiFetchedAt >
            15000) ||
        !apisFetchedLastHalfMinute[userId][msg.apiName]
      ) {
        getApis(clientInfo, msg.apiName)
          .then((result) => {
            if (result) {
              if (result.status === "success") {
                apisFetchedLastHalfMinute[userId][msg.apiName] = {
                  apiFetchedAt: Date.now(),
                  data: result.data,
                };

                socket.emit("api_response" + msg.id, {
                  success: true,
                  data: result.data,
                });
              } else if (result.status === "error") {
                console.error(
                  "API request",
                  msg.apiName,
                  " failed for user:",
                  userId,
                  "Error:",
                  result.error,
                  "Details:",
                  result.details,
                );
                socket.emit("api_response" + msg.id, {
                  success: false,
                  error: result.error,
                  details: result.details,
                });
              }
            } else {
              console.error(
                "API request",
                msg.apiName,
                " failed for user:",
                userId,
                "Error: No result returned from getApis function.",
              );
              socket.emit("api_response" + msg.id, {
                success: false,
                error: "No result returned from getApis function.",
              });
            }
          })
          .catch((error) => {
            console.error("API request failed for user:", userId, error);
            socket.emit("api_response" + msg.id, {
              success: false,
              error: "Failed to fetch API data",
            });
          });
      } else {
        if (apisFetchedLastHalfMinute[userId][msg.apiName]) {
          socket.emit("api_response" + msg.id, {
            success: true,
            data: apisFetchedLastHalfMinute[userId][msg.apiName].data,
          });
        }
      }
    }
  });
  socket.on("requestDailySpinData", () => {
    const dailySpinData = getDailySpinData(userId);
    socket.emit("dailySpinData", dailySpinData);
    claimDailySpin(userId, dailySpinData?.prize, dailySpinData?.amount);
  });
 
  socket.on("claimBigGoalPoints", (data) => {
    claimBigGoalPoints(data, userId, socket);
  });
  socket.on("createBigGoal", (data) => {
    createBigGoal(data, socket, userId);
  });
socket.on("request_leaderboard_data", (data) => {

  socket.emit("leaderboard_data", doStuffAbtLbRequests());
});
  socket.on("ping", () => {
    socket.emit("pong", { message: "pong" });
  });
  socket.on("getPointsOfUser", (userName) => {
    let userIdToFetch;
    for (const [id, userData] of Object.entries(hackaMeterData)) {
      if (userData.username.toLowerCase() === userName.toLowerCase()) {
        userIdToFetch = id;
        break;
      }
    }
    if (!userIdToFetch) {
      socket.emit("pointsOfUser", {
        error: "User not found",
        userId: null,
        points: null,
      });
      return;
    }
    const points = hackaMeterData[userIdToFetch]?.points ?? 0;
    socket.emit("pointsOfUser", {userName:userName, userId: userIdToFetch, points: points });
  });
  socket.on("getLeaderboards", (data) => {
    const leaderboards = doStuffAbtLbRequests();
    socket.emit("leaderboards", leaderboards);
  });
  socket.on("disconnect", () => {
    console.log("user disconnected", socket.id);
    currUsers--;
    console.log("current users:", currUsers);
    setTimeout(() => {
      if (userId && apisFetchedLastHalfMinute[userId]) {
        delete apisFetchedLastHalfMinute[userId];
      }
    }, 120000);
  });
});

server.listen(3068);

export { hackaMeterData, currentServer };
