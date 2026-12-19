import {hackaMeterData} from "./index.js";
const prizes = {
  ".6": { prize: "points", amount: 5 },
  ".3": { prize: "points", amount: 10 },
  ".09": { prize: "dog", amount: 1 },
  ".01": { prize: "dragon", amount: 1 }

};

export function getDailySpinData(userId) {
  let lastClamed = hackaMeterData[userId]["dailySpinLastClaimed"] || 0;
    let currentTime = Date.now();
    let timeSinceLastClaim = currentTime - lastClamed;
    let isEligible = timeSinceLastClaim >= 16 * 60 * 60 * 1000;
   if(isEligible) {
// spin
    let randomNum = Math.random();
for (let threshold in prizes) {
  if (randomNum <= parseFloat(threshold)) {
    let prize = prizes[threshold].prize;
    let amount = prizes[threshold].amount;
    return { eligible: true, prize: prize, amount: amount };
  }
}
return { eligible: true, prize: "points", amount: 2 }; 



   } else{
    return false
   }
}

 export function claimDailySpin(userId,prize,prizeAmount = 1) {
  if (getDailySpinData(userId)) {
    hackaMeterData[userId]["dailySpinLastClaimed"] = Date.now();
    if(prize == "points") {
      hackaMeterData[userId]["points"] += prizeAmount;
    } else {
        if(!hackaMeterData[userId]["inventory"]) {
            hackaMeterData[userId]["inventory"] = [];
        }
        if(hackaMeterData[userId]["inventory"][prize]) {
            hackaMeterData[userId]["inventory"][prize] += prizeAmount;
        } else {
            hackaMeterData[userId]["inventory"][prize] = prizeAmount;
        }
        
    }
    return true;
  } else {
    return false;
  }
}