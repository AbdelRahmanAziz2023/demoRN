# 🛍️ Expo E-Commerce Demo App

Welcome to the **Expo E-Commerce Demo App** 👋  
This is a training project built with **React Native (Expo)** to demonstrate modern state management, API integration, and authentication using Firebase.

---

## 🚀 Overview

This app showcases a simple yet powerful **e-commerce experience**, including:

- 🛒 Product browsing from a **demo API**
- 🔍 Search functionality
- ❤️ Favorites management
- 🧺 Cart management
- 🔐 Google Sign-In with **Firebase Authentication**
- ⚡️ State management via **Redux Toolkit (RTK)**
- 🌐 Data fetching and caching with **RTK Query**
- 🎨 **SVG** icons and images for UI elements

It’s designed as a **learning and training project** to explore best practices for scalable React Native app architecture.

---

## 🧠 Tech Stack

- **Framework:** [Expo](https://expo.dev)
- **Language:** TypeScript
- **State Management:** Redux Toolkit (RTK)
- **Data Fetching:** RTK Query
- **Authentication:** Firebase (Google Sign-In)
- **UI Assets:** SVG images and icons
- **Routing:** Expo Router (file-based routing)

---

## ⚙️ Getting Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Project Structure

DEMORN/
│
├── assets/                 # Images, SVGs, fonts
├── src/
│   ├── app/                # Expo Router entry & navigation
│   ├── components/         # Reusable UI components
│   ├── constants/          # Colors, sizes, base URLs, etc.
│   ├── context/            # Context Providers (if used)
│   ├── hooks/              # Custom hooks
│   ├── middlewares/        # Redux middleware setup
│   ├── screens/            # App screens (Home, Cart, Fav, etc.)
│   ├── services/           # RTK Query API services
│   ├── slices/             # Redux slices for state
│   ├── stores/             # Redux store configuration
│   ├── types/              # Global TypeScript types
│   └── utils/              # Utility functions and helpers
│
├── firebaseConfig.js       # Firebase credentials
├── ReactotronConfig.js     # Reactotron setup
├── expo-env.d.ts           # Type definitions for Expo
├── app.json                # Expo project configuration
├── tsconfig.json           # TypeScript configuration
├── package.json
└── README.md

## Features Summary
| Feature                 | Description                                |
| ----------------------- | ------------------------------------------ |
| 🛍 Product List         | Fetch and display products from a demo API |
| 🔍 Search               | Real-time product search                   |
| ❤️ Favorites            | Add/remove favorite products (Redux state) |
| 🧺 Cart                 | Add, remove, and update quantities         |
| 🔐 Google Sign-In       | Firebase Authentication integration        |
| ⚡ API Layer             | RTK Query handles caching and invalidation |
| 🧩 Modular Architecture | Organized by feature and responsibility    |
| 🧠 TypeScript           | Type-safe development experience           |


## Developer Tools
| Tool       | Purpose                            |
| ---------- | ---------------------------------- |
| Reactotron | Inspect Redux actions and app logs |
| ESLint     | Code linting and consistency       |
| TypeScript | Type-checking and IDE support      |
| EAS        | For building standalone Expo apps  |


## Get a fresh project

When you're ready, run:

```bash
npm run lint          # Lint your code
npm run start         # Run Expo development server
npm run reset-project # Reset starter project

```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.


## Author
Abdelrahman Aziz
📧 Email: [abdelrahmanaziz23@gmail.com]
🔗 GitHub: (https://github.com/AbdelRahmanAziz2023)