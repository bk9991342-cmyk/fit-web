const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");
const themeBtn = document.getElementById("theme-btn");

// WORKOUT DASHBOARD

const workoutForm = document.getElementById("workout-form");
const workoutList = document.getElementById("workout-list");

const totalWorkouts = document.getElementById("total-workouts");
const totalMinutes = document.getElementById("total-minutes");
const totalCalories = document.getElementById("total-calories");

let workouts =
  JSON.parse(localStorage.getItem("fitnessWorkouts")) || [];


const calculateBMI = document.getElementById("calculate-bmi");

const joinModal = document.getElementById("join-modal");
const modalClose = document.getElementById("modal-close");
const joinForm = document.getElementById("join-form");
const successMessage = document.getElementById("success-message");

const joinButtons = document.querySelectorAll(".btn");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  themeBtn.innerHTML = isDark
    ? '<i class="ri-sun-line"></i>'
    : '<i class="ri-moon-line"></i>';

  localStorage.setItem("darkMode", isDark);
});

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-mode");
  themeBtn.innerHTML = '<i class="ri-sun-line"></i>';
}

// WORKOUT DASHBOARD

const workoutForm = document.getElementById("workout-form");
const workoutList = document.getElementById("workout-list");

const totalWorkouts = document.getElementById("total-workouts");
const totalMinutes = document.getElementById("total-minutes");
const totalCalories = document.getElementById("total-calories");

let workouts =
  JSON.parse(localStorage.getItem("fitnessWorkouts")) || [];


// ADD WORKOUT

workoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const type = document.getElementById("workout-type").value;

  const duration = Number(
    document.getElementById("workout-duration").value
  );

  const calories = Number(
    document.getElementById("workout-calories").value
  );

  const workout = {
    id: Date.now(),
    type: type,
    duration: duration,
    calories: calories,
    date: new Date().toLocaleDateString(),
  };

  workouts.push(workout);

  saveWorkouts();

  displayWorkouts();

  workoutForm.reset();
});


// SAVE TO LOCAL STORAGE

function saveWorkouts() {
  localStorage.setItem(
    "fitnessWorkouts",
    JSON.stringify(workouts)
  );
}


// DISPLAY WORKOUTS

function displayWorkouts() {

  if (workouts.length === 0) {
    workoutList.innerHTML = `
      <p class="no-workouts">
        No workouts added yet.
      </p>
    `;

    updateStats();

    return;
  }

  workoutList.innerHTML = "";

  workouts.forEach((workout) => {

    const workoutItem = document.createElement("div");

    workoutItem.classList.add("workout__item");

    workoutItem.innerHTML = `
      <div class="workout__info">

        <h4>
          ${workout.type}
        </h4>

        <p>
          ${workout.duration} minutes
          •
          ${workout.calories} calories
          •
          ${workout.date}
        </p>

      </div>

      <button
        class="delete-workout"
        data-id="${workout.id}"
      >
        <i class="ri-delete-bin-line"></i>
      </button>
    `;

    workoutList.appendChild(workoutItem);
  });

  updateStats();
}


// DELETE WORKOUT

workoutList.addEventListener("click", (e) => {

  const deleteButton =
    e.target.closest(".delete-workout");

  if (!deleteButton) {
    return;
  }

  const id = Number(
    deleteButton.dataset.id
  );

  workouts = workouts.filter(
    (workout) => workout.id !== id
  );

  saveWorkouts();

  displayWorkouts();
});


// UPDATE STATISTICS

function updateStats() {

  const workoutCount = workouts.length;

  const minutes = workouts.reduce(
    (total, workout) => {
      return total + workout.duration;
    },
    0
  );

  const calories = workouts.reduce(
    (total, workout) => {
      return total + workout.calories;
    },
    0
  );

  totalWorkouts.textContent = workoutCount;

  totalMinutes.textContent = minutes;

  totalCalories.textContent = calories;
}


// LOAD DATA WHEN PAGE OPENS

displayWorkouts();

calculateBMI.addEventListener("click", () => {
  const height = Number(document.getElementById("height").value);
  const weight = Number(document.getElementById("weight").value);
  const result = document.getElementById("bmi-result");

  if (height <= 0 || weight <= 0) {
    result.textContent = "Please enter valid height and weight.";
    return;
  }

  const heightInMeters = height / 100;

  const bmi = weight / (heightInMeters * heightInMeters);

  let category;

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obesity";
  }

  result.textContent = `Your BMI is ${bmi.toFixed(1)} — ${category}`;
});

joinForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const membership = document.getElementById("membership").value;
  const selectedClass = document.getElementById("class").value;

  const registration = {
    name,
    email,
    phone,
    membership,
    class: selectedClass,
    date: new Date().toLocaleString(),
  };

  localStorage.setItem(
    "fitnessRegistration",
    JSON.stringify(registration)
  );

  // Hide form
  joinForm.style.display = "none";

  // Show submitted information
  successMessage.innerHTML = `
    <i class="ri-checkbox-circle-line"></i>

    <h3>Registration Successful!</h3>

    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Membership:</strong> ${membership}</p>
    <p><strong>Class:</strong> ${selectedClass}</p>

    <button
      class="btn"
      id="close-success"
      type="button"
    >
      Done
    </button>
  `;

  successMessage.classList.add("active");

  document.getElementById("close-success").addEventListener("click", () => {
    closeModal();
  });
});

const scrollRevealOption = {
  origin: "bottom",
  distance: "50px",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".header__content h2", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__content p", {
  ...scrollRevealOption,
  delay: 1500,
});
ScrollReveal().reveal(".header__btn", {
  ...scrollRevealOption,
  delay: 2000,
});

ScrollReveal().reveal(".about__image img", {
  ...scrollRevealOption,
  origin: "left",
});
ScrollReveal().reveal(".about__content .section__header", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".about__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".about__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".service__card", {
  duration: 1000,
  interval: 500,
});

ScrollReveal().reveal(".facility__content .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".facility__content p", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".mentor__card", {
  ...scrollRevealOption,
  interval: 500,
});

ScrollReveal().reveal(".banner__content h2", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".banner__content p", {
  ...scrollRevealOption,
  delay: 500,
});

