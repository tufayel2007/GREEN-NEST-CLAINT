# 🍃 GreenNest – Indoor Plant Care & Store

## 🌱 Overview

**GreenNest** is a modern, responsive Single Page Application (SPA) designed for indoor plant enthusiasts. It serves as a comprehensive platform where users can **explore plant care guides**, browse and **purchase indoor plants**, and **book expert consultation services**. Our goal is to make homes greener, healthier, and more peaceful by connecting users with the plants and knowledge they need.

---

## 🎯 Project Goals

This project aims to achieve the following core objectives:

- **Responsive Design:** Build a visually appealing, calming, and minimalistic user interface using Tailwind CSS that is fully responsive across all devices.
- **Secure Authentication:** Implement robust user authentication using **Firebase**, covering:
- Email/Password Signup and Login.
- Google Social Sign-In.
- Password Reset functionality.
- **Dynamic Data Handling:** Fetch all plant data dynamically from a **local `plants.json` file** to structure the store section.
- **Protected Routing:** Utilize **React Router DOM** to create secure, **Protected Routes** that restrict access to sensitive pages (like user profiles and service booking details) to authenticated users only.
- **SPA Architecture:** Maintain a seamless user experience characteristic of a single-page application.

---

## 🛠️ Technologies Used

| Category           | Technology                        | Purpose                                                                               |
| :----------------- | :-------------------------------- | :------------------------------------------------------------------------------------ |
| **Frontend**       | **React** + **Vite**              | Fast development environment and core UI library.                                     |
| **Styling**        | **Tailwind CSS**                  | Utility-first CSS framework for rapid, responsive styling.                            |
| **Routing**        | **React Router DOM**              | Managing application routing and protected paths.                                     |
| **Authentication** | **Firebase**                      | Backend-as-a-Service for user authentication.                                         |
| **Animations**     | **Framer Motion** / **Swiper.js** | Handling animations, transitions, and potentially carousels (e.g., in the Home page). |
| **Icons**          | **Lucide** / **React Icons**      | Modern, clean vector icons for UI elements.                                           |
| **Data**           | **Local JSON** + **LocalStorage** | Source of plant data and mock storage for session/user data.                          |

---

## 🧩 Core Features

### 1. 🧭 Layout Structure

The application follows a consistent layout with persistent navigation elements:

#### 🔹 Navbar

- **Logo:** Displays "GreenNest" with a leaf icon (e.g., `Leaf` from Lucide).
- **Navigation:** Features primary links: `Home`, `Plants`, and `My Profile`.
- **Conditional Rendering (Auth):**
  - **Logged In:** Shows the **User Avatar** and a **Dropdown Menu** containing links to `Profile` and a `Logout` button.
  - **Logged Out:** Displays clear `Login` and `Register` buttons.

#### 🔹 Footer

- **Visibility:** Visible on all routes.
- **Quick Links:** Includes `About`, `Contact`, and `Privacy Policy`.
- **Socials:** Links to Instagram, Facebook, and Pinterest.
- **Copyright:** `© 2025 GreenNest. All rights reserved.`

---

### 2. 🌿 Data Structure: `src/data/plants.json`

The store data is fetched from a local JSON file, structured as follows:

```json
[
  {
    "plantId": 1,
    "plantName": "Snake Plant",
    "scientificName": "Sansevieria trifasciata",
    "category": "Air Purifier",
    "originCountry": "West Africa",
    "price": 18.0,
    "regionalPriceBDT": 1600,
    "rating": 4.8,
    "availableStock": 10,
    "careLevel": "Easy",
    "description": "A hardy plant that purifies indoor air and thrives in low light.",
    "uses": [
      "Air purification (removes toxins like formaldehyde)",
      "Ornamental indoor decoration",
      "Used in traditional medicine for minor skin issues"
    ],
    "growthConditions": {
      "light": "Low to medium indirect light",
      "water": "Once every 2 weeks",
      "temperature": "15°C–30°C"
    },
    "medicinalUses": true,
    "marketDemand": "High urban indoor demand",
    "providerName": "UrbanGreen Studio",
    "image": "https://images.squarespace-cdn.com/content/v1/54fbb611e4b0d7c1e151d22a/1610074066643-OP8HDJUWUH8T5MHN879K/Snake+Plant.jpg?format=1000w"
  },
  "and others"
]
```

Detail,Information
Name,[Tufayel Ahmed ]
Role,Front-End Developer / React Specialist
Email,[ta07092007@gmail.come ]

GitHub,[https://github.com/]

GreenNest: Your Indoor Oasis. Shop, Care, Thrive.
