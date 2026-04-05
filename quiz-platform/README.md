# 🧠 Online Quiz Platform

A full-stack quiz application built with **Spring Boot** (backend) and **React + Vite** (frontend).

---

## 🚀 How to Run

### Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+

---

### ▶️ Run Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

Backend runs on: **http://localhost:8080**

H2 Console (for DB inspection): **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:quizdb`
- Username: `sa` | Password: *(leave blank)*

---

### ▶️ Run Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: **http://localhost:5173**

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/quiz` | Create a quiz |
| GET | `/api/quiz` | Get all quizzes |
| GET | `/api/quiz/{id}` | Get quiz with questions |
| POST | `/api/question` | Add question to quiz |
| POST | `/api/submit` | Submit answers & get score |
| GET | `/api/results` | Get all results |

---

## 🧩 Features

- ✅ Admin can create quizzes with title & description
- ✅ Admin can add multiple-choice questions (4 options)
- ✅ Users enter their name and attempt any quiz
- ✅ Question navigator with progress tracking
- ✅ Auto-evaluated on submission
- ✅ Instant result page with grade (A+/A/B/C/D/F)
- ✅ Results stored in H2 in-memory database
- ✅ CORS enabled for localhost:5173

---

## 📁 Project Structure

```
quiz-platform/
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/quiz/
│       ├── QuizPlatformApplication.java
│       ├── CorsConfig.java
│       ├── controller/QuizController.java
│       ├── service/QuizService.java
│       ├── repository/{Quiz,Question,Result}Repository.java
│       ├── model/{Quiz,Question,Result}.java
│       └── dto/...
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── context/QuizContext.jsx
        ├── services/api.js
        ├── components/{Navbar,QuizCard}.jsx
        └── pages/{Home,QuizPage,ResultPage,AdminPage}.jsx
```

---

## 🖥️ Usage

1. Go to **Admin** page → create a quiz
2. Add questions with 4 options and mark the correct one
3. Go to **Home** page → enter your name → start a quiz
4. Answer all questions → submit → see your result!
