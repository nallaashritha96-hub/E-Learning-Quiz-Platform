# E-Learning Quiz Platform

A MERN-stack web application that provides an interactive online learning and quiz experience. Students can explore courses, attempt multiple-choice quizzes, view their scores, and track their previous quiz performance. Administrators can manage courses, create quizzes, and monitor student results.

## Features

### Student

- Student registration and login.
- Browse available courses.
- View quizzes for enrolled courses.
- Attempt multiple-choice quizzes.
- Submit quiz answers.
- Automatic score calculation.
- View correct answers and quiz results.
- Track previous quiz attempts and performance.

### Admin

- Secure admin login.
- Admin dashboard.
- Add and manage courses.
- Create quizzes for available courses.
- Add questions with four multiple-choice options.
- Set correct answers.
- View student quiz results.

## Project Constraints

- Maximum of 10 students.
- Maximum of 3 courses.
- Four options for each quiz question.
- Automatic quiz score calculation.
- Lessons and video content are not included.

## Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend user interface |
| Node.js | Server-side runtime |
| JavaScript | Application logic |
| CSS | Styling |
| Vite | Frontend development server |
| JWT | Authentication |
| Bcryptjs | Password hashing |
| Mongoose | MongoDB object modeling |

## Project Architecture

```text
E-Learning Quiz Platform/
│
├── backend/
│   ├── data/
│   │   └── quizData.js
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── createAdmin.js
│   ├── seedQuizzes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Courses.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Quiz.jsx
│   │   │   └── Results.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── index.jsx
│   └── package.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## Database

**Database name:** `elearning_quiz`

The application uses MongoDB to store application data, including user accounts, courses, quizzes, questions, and student quiz results.

## Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/nallaashritha96-hub/E-Learning-Quiz-Platform.git
cd E-Learning-Quiz-Platform
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD