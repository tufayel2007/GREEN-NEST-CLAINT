# 🍃 GreenNest – Indoor Plant Care & Store

## 🌱 Overview

**GreenNest** is a modern single-page web application built for indoor plant enthusiasts.  
Users can explore plant care guides, purchase plants, and even book expert consultations —  
making their homes greener, healthier, and more peaceful.

---

## 🎯 Project Goals

✅ Build a responsive, visually appealing plant care & store platform.  
✅ Implement secure **Firebase Authentication** (Signup, Login, Google Sign-In, Forgot Password).  
✅ Fetch plant data dynamically from a **local JSON file**.  
✅ Create **Protected Routes** for service details and user profiles.  
✅ Maintain a calming and minimalistic user interface (SPA).

---

## 🧩 Core Features

### 1. 🧭 Layout Structure

#### 🔹 Navbar

- **Logo:** GreenNest
- **Navigation Links:** Home | Plants | My Profile
- **Conditional Rendering:**
  - Logged in → User Avatar + Dropdown (Profile, Logout)
  - Logged out → Login / Register Buttons

#### 🔹 Footer

- Quick Links: About | Contact | Privacy Policy
- Social Media Icons: Instagram, Facebook, Pinterest
- `© 2025 GreenNest. All rights reserved.`

🪴 **Navbar and Footer remain visible on all routes.**

---

### 2. 🌿 JSON Data Setup

A local `plants.json` file with at least **6 indoor plants**.

Each plant object contains:

```json
{
  "plantId": 1,
  "plantName": "Snake Plant",
  "category": "Air Purifier",
  "price": 18,
  "rating": 4.8,
  "availableStock": 10,
  "careLevel": "Easy",
  "description": "A hardy plant that purifies indoor air and thrives in low light.",
  "image": "https://i.postimg.cc/example1.png",
  "providerName": "UrbanGreen Studio"
}
```

🛠️ Technologies Used

React + Vite ⚡

React Router DOM

Firebase Authentication

Tailwind CSS

Framer Motion / Swiper.js

Lucide / React Icons

LocalStorage (for mock user data)
🔐 Authentication System
🟩 Login Page

Email & Password fields

Forgot Password link

Login button

Social Login (Google)

Redirects user to Home/Profile on success

Error handling for invalid credentials

🟨 Signup Page

Name, Email, Photo URL, Password fields

Password Validation:

Must contain Uppercase, Lowercase, and ≥6 characters

Google Sign-Up Option

Redirects user to Home on success

Error messages shown within form

🟦 Forgot Password Page

Enter email → Sends Gmail reset link

Shows success / error message via toast
