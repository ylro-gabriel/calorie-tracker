const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const calorieTracker = {
  dailyGoal: 2000,
  logs: [],
};
let nextLogId = 1;

function showMenu() {
  console.log(`
    ---SIMPLE CALORIE TRACKER---
    
    1. View Calorie Logs
    2. Add Calorie Log
    3. Update Calorie Log
    4. Remove Calorie Log
    5. View Daily Summary
    6. Exit    
    `);

  rl.question("Enter your choice: ", (choice) => {
    switch (choice) {
      case "1":
        viewCalorieLogs();
        break;
      case "2":
        addCalorieLog();
        break;
      case "3":
        updateCalorieLog();
        break;
      case "4":
        removeCalorieLog();
        break;
      case "5":
        viewDailySummary();
        break;
      case "6":
        console.log(`
        Thank you for using Simple Calorie Tracker,
        Bye!
                    `);
        rl.close();
        break;
      default:
        console.log("Invalid choice. Please try again.");
        showMenu();
        break;
    }
  });
}

//function to add calorie log
function addCalorieLog() {
  console.log(`
    1. Breakfast
    2. Lunch
    3. Dinner
    4. Snack
  `);

  rl.question("Select a meal: ", (choice) => {
    let meal;

    switch (choice) {
      case "1":
        meal = "Breakfast";
        break;
      case "2":
        meal = "Lunch";
        break;
      case "3":
        meal = "Dinner";
        break;
      case "4":
        meal = "Snack";
        break;
      default:
        console.log("Invalid. Try again.");
        addCalorieLog();
        return;
    }

    function askForCalories() {
      rl.question("Enter calories: ", (calories) => {
        const cleanCalories = calories.trim();

        if (cleanCalories === "") {
          console.log("Invalid! Enter an amount.");
          askForCalories();
          return;
        }

        const validCalories = Number(cleanCalories);

        if (!Number.isFinite(validCalories) || validCalories < 1) {
          console.log("Invalid! Enter a valid amount.");
          askForCalories();
          return;
        }

        calorieTracker.logs.push({
          id: nextLogId,
          meal: meal,
          calories: validCalories,
        });

        nextLogId++;

        console.log(`Success! Added ${validCalories} cal`);
        showMenu();
      });
    }

    askForCalories();
  });
}

//function to view list of logs
function viewCalorieLogs() {
  console.log("--- CALORIE LOGS ---");
  if (calorieTracker.logs.length === 0) {
    console.log("No calorie logs found.");
    showMenu();
    return;
  }

  for (let i = 0; i < calorieTracker.logs.length; i++) {
    console.log(
      `ID: ${calorieTracker.logs[i].id} | ${calorieTracker.logs[i].meal} | ${calorieTracker.logs[i].calories} cal`,
    );
  }

  showMenu();
}

function getTotalCalories() {
  let total = 0;

  for (let i = 0; i < calorieTracker.logs.length; i++) {
    total += calorieTracker.logs[i].calories;
  }

  return total;
}

//function to view daily summary (daily goal, total calories, remaining calories)
function viewDailySummary() {
  const totalCalories = getTotalCalories();
  const dailyGoal = calorieTracker.dailyGoal;
  console.log(`
    --- Daily Summary ---

    Daily Goal: ${dailyGoal} cal
    Total Calories: ${totalCalories} cal
    Remaining Calories: ${dailyGoal - totalCalories} cal
    `);

  showMenu();
}

//find log using id input
function findLogById(id) {
  for (let i = 0; i < calorieTracker.logs.length; i++) {
    if (id === calorieTracker.logs[i].id) {
      return calorieTracker.logs[i];
    }
  }
  return null;
}

//checks if log is empty
function isLogEmpty() {
  if (calorieTracker.logs.length === 0) {
    console.log("Cannot execute: Log is empty / No logs found.");
    showMenu();
    return true;
  }

  return false;
}

//function to update calorie log
function updateCalorieLog() {
  if (isLogEmpty()) return;

  rl.question("Enter id: ", (id) => {
    const cleanId = id.trim();

    if (cleanId === "") {
      console.log("Invalid. Cannot be empty.");
      updateCalorieLog();
      return;
    }

    const validId = Number(cleanId);

    if (!Number.isInteger(validId) || validId < 1) {
      console.log("Invalid. Enter a valid number.");
      updateCalorieLog();
      return;
    }

    const logToUpdate = findLogById(validId);

    if (logToUpdate === null) {
      console.log("Log not found.");
      updateCalorieLog();
      return;
    }

    function askForNewCalories() {
      rl.question("Enter new calories: ", (calories) => {
        const cleanCalories = calories.trim();

        if (cleanCalories === "") {
          console.log("Invalid. Cannot be empty.");
          askForNewCalories();
          return;
        }

        const validCalories = Number(cleanCalories);

        if (!Number.isFinite(validCalories) || validCalories < 1) {
          console.log("Invalid. Enter a valid amount.");
          askForNewCalories();
          return;
        }

        logToUpdate.calories = validCalories;

        console.log("Successfully updated!");
        showMenu();
      });
    }

    askForNewCalories();
  });
}

//function to remove calorie log
function removeCalorieLog() {
  if (isLogEmpty()) return;
  rl.question("Enter the id of the log you wish to remove: ", (id) => {
    const cleanId = id.trim();

    if (
      cleanId === "" ||
      Number.isNaN(Number(cleanId)) ||
      !Number.isInteger(Number(cleanId)) ||
      Number(cleanId) < 1
    ) {
      console.log("Invalid. Enter a valid ID.");
      removeCalorieLog();
      return;
    }
    const validLogId = Number(cleanId);
    let index = -1;
    for (let i = 0; i < calorieTracker.logs.length; i++) {
      if (validLogId === calorieTracker.logs[i].id) {
        index = i;
        break;
      }
    }
    if (index === -1) {
      console.log("Log not found.");
      removeCalorieLog();
      return;
    }

    calorieTracker.logs.splice(index, 1);
    console.log("Success! Log removed.");
    showMenu();
  });
}

showMenu();
