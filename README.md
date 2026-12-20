# E-Learning Quiz Platform

## 1. Project Description

The E-Learning Quiz Platform is a web-based application developed using the MERN stack. It provides an online environment where students can access courses, attempt quizzes, submit answers, and view their scores. Administrators can manage courses and quizzes and monitor student results.

## 2. Features and Functionality

### Student
- Student registration and login.
- View available courses.
- Access quizzes for different courses.
- Attempt multiple-choice quizzes.
- Submit quiz answers.
- View quiz scores and results.

### Admin
- Admin login.
- Admin dashboard.
- Manage courses and quizzes.
- View student quiz results.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | Backend runtime |
| Mongoose | MongoDB integration |
| Vite | Frontend development and build tool |
| Axios | API communication |
| React Router DOM | Frontend routing |
| JWT | Authentication |
| bcryptjs | Password hashing |

## 4. Project Architecture

The application follows the MERN stack architecture.

```text
E-Learning Quiz Platform
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── index.jsx
│   └── package.json
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── data/
│   ├── server.js
│   ├── createAdmin.js
│   └── package.json
│
├── .gitignore
└── README.md
```

### Backend API Routes

| Route | Purpose |
|---|---|
| `/api/auth` | Authentication |
| `/api/courses` | Course management |
| `/api/quizzes` | Quiz management |

The React frontend communicates with the Express backend using Axios. The backend uses Mongoose to interact with MongoDB.

## 5. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/nallaashritha96-hub/E-Learning-Quiz-Platform.git
cd E-Learning-Quiz-Platform
```

### Step 2: Configure Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own configuration.

### Step 3: Start Backend

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### Step 4: Configure Frontend

Open another terminal:

```bash
cd frontend
npm install
```

### Step 5: Start Frontend

```bash
npm run dev
```

The frontend runs on:

`http://localhost:5173`

## 6. Testing

The following application workflows were tested:

- Student registration and login.
- Viewing available courses.
- Accessing course quizzes.
- Attempting and submitting quizzes.
- Displaying quiz scores.
- Saving submitted results in MongoDB.
- Viewing student results through the Admin Dashboard.

## 7. Screenshots and Demo

Application screenshots will be added here.

## 8. AI Development Experience – Code0

Code0, an AI development tool available as a VS Code extension, is intended to support code understanding, development assistance, and debugging.

The following section will document the actual Code0 activities performed during this project.

### Code0 Activities

Activities performed, AI assistance received, independent verification, and final outcomes will be documented here after completing the respective tasks.

## 9. Known Limitations

- The application currently uses a local development configuration.
- The frontend CORS origin is configured for `http://localhost:5173`.
- A production deployment configuration is not included.

## 10. GitHub Repository

[ E-Learning Quiz Platform – GitHub Repository](https://github.com/nallaashritha96-hub/E-Learning-Quiz-Platform)
