# Payment Collection Mobile App

This repository contains the mobile frontend for the Payment Collection application.  
It is built using Expo and React Native and consumes the backend REST APIs.

---

## Tech Stack

- Expo (React Native)
- TypeScript
- Expo Router
- Axios

---

## Features

- View loan account details
- View outstanding EMI due
- Make EMI payments
- Backend validation error handling
- Clean, responsive UI
- Safe area handling for modern devices

---

## Project Structure

```
app/
├── _layout.tsx
├── modal.tsx
├── (tabs)/
│   ├── _layout.tsx
│   └── index.tsx
src/
└── api/
    └── client.ts
```

---

## Prerequisites

- Node.js
- npm
- Expo Go app (for physical device testing)

---

## Installation

```
npm install
```

---

## Running the App

```
npm start
```

You can run the app using:
- Expo Go (Android / iOS)
- Emulator
- Web (optional)

---

## Backend API Configuration

Update the API base URL in:

```
src/api/client.ts
```

Example:
```
baseURL: "http://192.168.1.13:3000/api"
```

Note:
- Do not use `localhost` when testing on a physical device
- Use your machine’s local IP address

---

## App Screens

### Home Screen
- Displays customer loan details
- Shows monthly EMI and total outstanding due
- Allows navigation to payment screen

### Payment Screen
- Accepts EMI payment
- Displays backend validation errors
- Shows payment success confirmation

---

## Business Rules Enforced

- Outstanding due is calculated server-side

---

## Deployment Notes

- Backend API URL is environment-driven
- HTTPS backend is required for production builds


