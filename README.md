# 🏋️ FitnessPoint – Fitness & Workout Dashboard

FitnessPoint is a responsive fitness and gym website built using **HTML, CSS, and JavaScript**. It combines a modern gym landing page with interactive features such as BMI calculation, workout tracking, progress statistics, membership plans, dark mode, and a registration modal.

## ✨ Features

### 🏠 Responsive Gym Website

* Modern fitness-focused hero section
* About section
* Fitness services
* Popular workout classes
* Facility information
* Trainer/mentor section
* Membership plans
* Footer section
* Responsive design for mobile, tablet, and desktop

### 🌙 Dark Mode

* Toggle between light and dark themes
* Theme preference is saved using `localStorage`
* Moon and sun icons change automatically

### 📱 Responsive Navigation

* Mobile hamburger menu
* Open and close navigation menu
* Navigation closes automatically after clicking a link
* Desktop navigation for larger screens

### 🧮 BMI Calculator

Users can enter their:

* Height in centimeters
* Weight in kilograms

The application calculates BMI using:

```text
BMI = weight / (height in meters × height in meters)
```

The result is categorized as:

* Underweight
* Normal Weight
* Overweight
* Obesity

### 🏃 Workout Dashboard

Users can add workouts with:

* Workout type
* Duration
* Calories burned

The dashboard automatically displays:

* Total Workouts
* Total Minutes
* Total Calories Burned

Users can also delete workouts from their workout history.

### 💾 Local Storage

The application uses browser `localStorage` to save:

* Workout history
* Dark mode preference
* Membership registration

Therefore, workout data remains available after refreshing the browser.

### 💳 Membership Plans

FitnessPoint provides three membership plans:

| Plan    |        Price |
| ------- | -----------: |
| Basic   |   ₹999/month |
| Premium | ₹1,999/month |
| Pro     | ₹2,999/month |

#### Basic

* Gym Access
* Cardio Equipment
* Locker Facility

#### Premium

* Gym Access
* Cardio Equipment
* Locker Facility
* Personal Trainer

#### Pro

* Unlimited Gym Access
* Personal Trainer
* Diet Plan
* Premium Classes

### 📝 Join Now Registration

Users can register by entering:

* Full Name
* Email
* Phone Number
* Membership
* Preferred Class

After submitting the form, a registration success message is displayed.

### ✨ Scroll Animations

The project uses **ScrollReveal.js** to create smooth animations when different sections appear on the screen.

### 🎨 Icons and Fonts

The project uses:

* **Remix Icon** for icons
* **Poppins** as the main font
* CSS variables for colors and reusable styling

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript ES6+
* DOM Manipulation
* LocalStorage API
* ScrollReveal.js
* Remix Icon
* Google Fonts

## 📁 Project Structure

```text
FitnessPoint/
│
├── index.html
├── style.css
├── main.js
│
├── assets/
│   ├── logo-white.png
│   ├── logo-dark.png
│   ├── header.png
│   ├── about.png
│   ├── service.png
│   ├── facility.jpg
│   ├── mentor-1.jpg
│   ├── mentor-2.jpg
│   ├── mentor-3.jpg
│   └── banner.png
│
└── README.md
```

## 👨‍💻 Author

**Babulal Kumar**
