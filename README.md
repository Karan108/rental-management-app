
# Rental Management App

A rental management system consisting of a **Node.js backend API** and a **React Native (Expo) Android app**.

---

## ✅ Project Structure

```
rental-management-app/
│── backend/         # Node.js + Express API with MongoDB
│── mobile-app/      # React Native mobile app (Expo)
│── .gitignore
│── README.md
```

---

## ⚡ Prerequisites

- Node.js (https://nodejs.org/)
- npm
- Git (https://git-scm.com/)
- Expo CLI (optional)
- MongoDB Atlas (https://www.mongodb.com/cloud/atlas)

---

## 🚀 Setup Backend

1. Navigate to backend folder:
    ```bash
    cd backend
    ```

2. Install dependencies:
    ```bash
    npm install
    ```

3. Create `.env` file in `backend/`:
    ```env
    PORT=5000
    MONGO_URI=YOUR_MONGODB_URI
    JWT_SECRET=your_jwt_secret
    ```

4. Start server:
    ```bash
    node server.js
    ```

---

## 🚀 Setup Mobile App

1. Navigate to mobile app folder:
    ```bash
    cd mobile-app
    ```

2. Install dependencies:
    ```bash
    npm install
    ```

3. Start Expo development server:
    ```bash
    npx expo start
    ```

4. Use the QR code in the Expo Dev Tools to run the app on an Android device or emulator.

---

## ✅ Notes

- Backend exposes APIs for authentication, property, tenant, and payment management.
- Mobile app consumes backend APIs via Axios.
- Recommended development editor: **Visual Studio Code**.
- Remember to store tokens securely (use SecureStore for React Native).

---

## 🧱 Git Commands

- Initialize Git:
    ```bash
    git init
    ```

- Add changes:
    ```bash
    git add .
    ```

- Commit changes:
    ```bash
    git commit -m "Initial project setup"
    ```

---

## 📚 Learn More

- React Native Docs: https://reactnative.dev/docs/getting-started  
- Express Docs: https://expressjs.com/  
- MongoDB Docs: https://docs.mongodb.com/  
- Expo Docs: https://docs.expo.dev/
