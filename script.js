const weeklyPlan = {
    monday: {
      title: "Monday – Full Body",
      duration: "15–20 minutes",
      rounds: 2,
      rest: "Rest 45–60 seconds between rounds",
      exercises: [
        "Jumping Jacks – 30 sec",
        "Push-Ups – 10",
        "Bodyweight Squats – 15",
        "Plank – 20 sec",
        "High Knees – 30 sec"
      ]
    },
    wednesday: {
      title: "Wednesday – Speed & Core",
      duration: "15–20 minutes",
      rounds: 2,
      rest: "Rest 45–60 seconds between rounds",
      exercises: [
        "Fast Feet – 20 sec",
        "Mountain Climbers – 20",
        "Side Plank – 15 sec each side",
        "Bear Crawl – 20 sec",
        "Single-Leg Balance – 30 sec each leg"
      ]
    },
    friday: {
      title: "Friday – Baseball Skills",
      duration: "15–20 minutes",
      rounds: 1,
      rest: "Go at a steady pace",
      exercises: [
        "Play Catch – 8–10 min",
        "Hit off Tee – 20 swings",
        "Fielding Practice – 5 min",
        "Sprint Races – 5",
        "Stretch – 2 min"
      ]
    }
  };
  
  const workoutDiv = document.getElementById("workout");
  const dayTitle = document.getElementById("dayTitle");
  const dayInfo = document.getElementById("dayInfo");
  const resetBtn = document.getElementById("resetBtn");
  
  function loadDay(day) {
    workoutDiv.innerHTML = "";
    dayTitle.textContent = weeklyPlan[day].title;
    dayInfo.textContent = `${weeklyPlan[day].duration} • ${weeklyPlan[day].rounds} round(s) • ${weeklyPlan[day].rest}`;
  
    weeklyPlan[day].exercises.forEach((exercise, index) => {
      const div = document.createElement("div");
      div.className = "exercise";
      div.innerHTML = `
        <span>${exercise}</span>
        <button onclick="completeExercise(${index})">Done</button>
      `;
      workoutDiv.appendChild(div);
    });
  }
  
  function completeExercise(index) {
    document.querySelectorAll(".exercise")[index].classList.add("completed");
  }
  
  resetBtn.addEventListener("click", () => {
    document.querySelectorAll(".exercise")
      .forEach(div => div.classList.remove("completed"));
  });
  
  // Default load
  loadDay("monday");
  