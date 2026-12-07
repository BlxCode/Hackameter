import "dotenv/config";
import { hackaMeterData } from "./index.js";
const goalRequirements = {
  name: { required: true, minLength: 3, maxLength: 16 },
  description: { required: false, maxLength: 40 },
  amount: { required: true, min: 1, max: 5000 },
  date: { required: true },
};
function createBigGoal(data, socket, userId) {
  console.log("createBigGoal called with data:", data);

  if (
    !data ||
    !data.name ||
    !data.description ||
    !data.amount ||
    !data.date
  ) {
    console.error("Invalid data received for createBigGoal:", data);
    socket.emit("createBigGoalResponse", {
      success: false,
      message: "Invalid data provided.",
    });
    return;
  } else {
    if (
      data.name.length < goalRequirements.name.minLength ||
      data.name.length > goalRequirements.name.maxLength
    ) {
      socket.emit("createBigGoalResponse", {
        success: false,
        message: "Big goal name must be between 3 and 16 characters.",
      });
      return;
    } else if (data.date < Date.now()) {
      socket.emit("createBigGoalResponse", {
        success: false,
        message: "Deadline must be in the future.",
      });
      return;
    } else if (data.amount < goalRequirements.amount.min || data.amount > goalRequirements.amount.max) {
      socket.emit("createBigGoalResponse", {
        success: false,
        message: "Amount must be between 1 and 5000.",
      });
      return;
    }

    // akshuall stuff now

    hackaMeterData[userId].bigGoal = {
      name: data.name,
      description: data.description,
      amount: data.amount,
      date: data.date,
      projects: data.projects,
      dateCreated: Date.now(),
    };

    socket.emit("createBigGoalResponse", {
      success: true,
      message: "Big goal created successfully.",

    });
  }
}

export { createBigGoal };
