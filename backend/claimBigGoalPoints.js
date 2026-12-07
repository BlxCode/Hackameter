import { hackaMeterData } from "./index.js";
function claimBigGoalPoints(data,userId,socket) {
console.log("attempting to claim big goal points for userId:", userId);
console.log("hackaMeterData for userId:", userId, hackaMeterData[userId]);
    if(hackaMeterData[userId]){
        console.log("aerfoidhaedioushf")
        if(hackaMeterData[userId].bigGoal.status == "completed"){
            hackaMeterData[userId].bigGoal.status = "claimed";
            hackaMeterData[userId].points += Number(hackaMeterData[userId].bigGoal.amount);
// give achievement

if(hackaMeterData[userId].achievements["bigGoalCompleted"]){
    console.log("User already has bigGoalCompleted achievement.");
} else {
    hackaMeterData[userId].achievements["bigGoalCompleted"] = {
        dateClaimed: Date.now(),
        claimed: true,
        message: `Completed Big Goal: ${hackaMeterData[userId].bigGoal.name} in projects: ${(hackaMeterData[userId].bigGoal.projects !== "𝓪𝔩𝓵")? (hackaMeterData[userId].bigGoal.projects.length < 3)? hackaMeterData[userId].bigGoal.projects.join(", "): `${hackaMeterData[userId].bigGoal.projects.length} projects}` : "All"}.`,
    };
    console.log("Awarded bigGoalCompleted achievement to userId:", userId);
}




            socket.emit("bigGoalPointsClaimed", {status: "success", points: hackaMeterData[userId].points, success: true});
            console.log("Big Goal points claimed for userId:", userId, "New points total:", hackaMeterData[userId].points);
            // delete big goal after claiming
            delete hackaMeterData[userId].bigGoal;
            console.log("Big Goal deleted for userId:", userId);
            hackaMeterData[userId].bigGoal = {
            };
        } else {
            socket.emit("bigGoalPointsClaimed", {status: "error", error: "Big Goal not completed or already claimed.", success: false});
            console.log("Big Goal points claim failed for userId:", userId, "Status:", hackaMeterData[userId].bigGoal.status);
        }
    } 



}

export { claimBigGoalPoints };