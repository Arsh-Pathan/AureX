# 🚀 AureX - Smart Curriculum & Attendance

AureX is a modern solution for educational institutions designed to automate attendance, streamline academic management, and empower students to make the most of their time. It replaces manual, time-consuming processes with a smart, integrated, and secure digital platform.

## ❗ The Problem

Many educational institutions rely on manual attendance systems that are inefficient and prone to errors. This consumes valuable class time and leads to inaccurate records. Furthermore, students often lack structured guidance during free periods, leading to unproductive use of time and misalignment with their academic goals. There is a clear need for a unified tool that integrates daily schedules, personal planning, and automated tracking to enhance both administrative efficiency and student development.

## ✨ The Solution: AureX

AureX addresses these challenges by providing a comprehensive mobile application for students, teachers, and administrators. It digitizes workflows, centralizes academic resources, and provides insightful data to foster a more structured and productive learning environment.

### 🌟 Key Features

-   **📲 Smart Attendance System**: Utilizes One-Time QR Codes (OTQC) combined with biometric verification (Face ID or fingerprint) for secure, proxy-safe attendance marking.
-   **📚 Unified Academic Hub**: Provides students with a single platform to access the syllabus, study materials, academic information, and links to free courses.
-   **📊 Dedicated Dashboards**:
    -   **Students**: Track attendance, monitor academic progress, and manage personal development activities.
    -   **Teachers**: Manage records, track student attendance and performance, and handle bulk attendance.
    -   **Admins**: Oversee institutional data, manage digital records, and gain insights into student engagement.
-   **🤖 AI-Powered Insights**: Smart dashboards provide quick summaries and performance analysis to support data-driven decision-making for all users.
-   **📁 Digital Document Management**: A unified platform for storing, sharing, and organizing documents, reducing paperwork and improving efficiency.
-   **🎯 Productive Free Time**: Helps students manage their free hours productively with access to structured academic and extracurricular information.

## 💻 Technologies Used

### 📱 Frontend (AureX App)

-   **Framework**: React Native with Expo
-   **Navigation**: React Navigation
-   **UI**: React Native Gifted Charts, React Native SVG
-   **Tooling**: TypeScript, ESLint

### ☁️ Backend (Server)

-   **Framework**: Express.js
-   **Database**: SQLite
-   **Authentication**: bcrypt, JSON Web Tokens (JWT)
-   **Tooling**: Nodemon for development

## 🚀 Getting Started

### ✅ Prerequisites

-   Node.js and npm
-   Expo CLI (`npm install -g expo-cli`)
-   Android Studio or Xcode

### ⚙️ Installation and Running

**1. Backend (Server)**

```bash
cd Server
npm install
npm run dev
```

**2. Frontend (AureX App)**

```bash
cd AureX
npm install
npm start
```

This will start the Metro bundler. You can then run the app on an Android emulator, iOS simulator, or on your physical device using the Expo Go app.
