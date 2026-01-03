# Chatbot Backend (Firebase Functions + Node.js)

A backend service for a chatbot built using **Firebase Cloud Functions** and **Firestore**.  
This project exposes API endpoints that can be connected to any frontend (web or mobile) to send user messages and receive chatbot responses.

The backend follows a serverless architecture and is designed to be scalable, secure, and easy to integrate with modern applications.

---

## Features
- Serverless backend using Firebase Cloud Functions
- Firestore database support for storing messages or chat-related data
- Secure handling of API keys using environment variables
- Includes a test script to validate API integration
- Easily connectable to any frontend (React, HTML/CSS, mobile apps)

---

## Tech Stack
- **Backend:** Node.js (Firebase Cloud Functions)
- **Database:** Firebase Firestore
- **Tools & Services:** Firebase CLI, Git, VS Code

---

## Project Structure
```txt
Chatbot-backend/
├── functions/                # Firebase Cloud Functions source code
├── firestore.rules           # Firestore security rules
├── firestore.indexes.json    # Firestore indexes configuration
├── firebase.json             # Firebase project configuration
└── README.md                 # Project documentation
