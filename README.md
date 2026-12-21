# E-Learning Quiz Platform

A MERN-stack web application that provides an interactive online learning and quiz experience. Students can explore courses, attempt multiple-choice quizzes, view their scores, and track their previous quiz performance. Administrators can manage courses, create quizzes, and monitor student results.

## Features

### Student
- Student registration and login.
- Browse and explore available courses.
- View quizzes for available courses.
- Attempt multiple-choice quizzes.
- Submit quiz answers.
- Automatic score calculation.
- View scores and correct answers.
- Track previous quiz results.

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
- Four options for each question.
- Automatic score calculation.
- Lessons and video content are not included.

## Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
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

**Database Name:** `elearning_quiz`

MongoDB is used to store user accounts, courses, quizzes, questions, and student quiz results.

## Installation and Setup

### Prerequisites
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

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
ADMIN_NAME=Administrator
```

Replace the example values with your own credentials. Never upload the actual `.env` file to GitHub.

Create or update the admin account:

```bash
npm run create-admin
```

Start the backend:

```bash
npm run dev
```

Backend URL: http://localhost:5000

### 3. Frontend Setup

Open another terminal in the project folder:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## How to Use

### Student Workflow
1. Register a student account.
2. Login to the application.
3. Explore available courses.
4. Select a course and view its quizzes.
5. Attempt a quiz.
6. Submit answers.
7. View the score and correct answers.
8. Check previous quiz results.

### Admin Workflow
1. Login using admin credentials.
2. Open the admin dashboard.
3. Manage available courses.
4. Create quizzes and add questions.
5. Set correct answers.
6. View student quiz results.

## Testing

The following workflows have been tested:

- Student registration and login.
- Admin login.
- Course listing and browsing.
- Quiz availability.
- Quiz attempt and submission.
- Automatic score calculation.
- Saving quiz results in MongoDB.
- Displaying student results in the admin dashboard.

## Screenshots

### 1. Student Dashboard
![Student Dashboard](screenshots/Studen%20dashboard.png)

### 2. Explore Courses
![Explore Courses](screenshots/Explore%20courses.png)

### 3. Admin Dashboard
![Admin Dashboard](screenshots/Admindashboard.png)

### 4. Create Quiz
![Create Quiz](screenshots/Create%20quiz.png)

### 5. Attempting Quiz
![Attempting Quiz](screenshots/attempting%20quiz.png)

### 6. Quiz Result
![Quiz Result](screenshots/quiz%20result.png)

### 7. Student Results
![Student Results](screenshots/Studen%20result.png)

### 8. Manage Courses
![Manage Courses](screenshots/Manage%20and%20courses.png)

### 9. Additional Screenshot
![Application Screenshot](screenshots/screenshot1.png)

## AI Development Experience – Code0

The Code0 VS Code extension was used to analyze and understand the E-Learning Quiz Platform. Five analysis activities were performed to understand the project architecture, frontend, backend, database, authentication, and quiz workflows.

### Activity 1: Project Architecture and Folder Structure

**Objective:** Understand the overall MERN stack architecture and project organization.

- Identified the frontend and backend responsibilities.
- Reviewed the React application structure.
- Reviewed Express routes, MongoDB models, and middleware.
- Understood how frontend requests communicate with backend APIs.
- Traced the request flow from the frontend to MongoDB and back.

**Request flow:**

Frontend → Express Server → Middleware → API Routes → Mongoose Models → MongoDB → JSON Response → Frontend.

### Activity 2: React Frontend Analysis

**Objective:** Understand how the React frontend works.

Reviewed the following:
- Login and registration pages.
- Student dashboard and admin dashboard.
- Course browsing and enrollment.
- Quiz participation and result pages.
- React Router navigation.
- Axios API integration.
- Authentication token handling using local storage.

Important frontend files include:
- `App.jsx`
- `api.js`
- `Login.jsx`
- `Register.jsx`
- `Courses.jsx`
- `Quiz.jsx`
- `Results.jsx`

### Activity 3: Node.js and Express.js Backend Analysis

**Objective:** Understand backend configuration and API request handling.

Reviewed:
- Express server configuration in `server.js`.
- Authentication routes.
- Course management routes.
- Quiz management and submission routes.
- Authentication middleware.
- MongoDB connection.
- Request validation and error handling.

**Backend request flow:**

HTTP Request → Express Middleware → API Route → Authentication and Authorization → Database Operation → JSON Response.

### Activity 4: MongoDB Database Analysis

**Objective:** Understand database structure, relationships, and operations.

Reviewed the following MongoDB models:

| Model | Purpose |
|---|---|
| User | Stores student and admin account details. |
| Course | Stores available course information. |
| Quiz | Stores quiz details and questions. |
| Result | Stores student quiz scores and submitted answers. |

Also analyzed:
- MongoDB ObjectId references.
- Relationships between users, courses, quizzes, and results.
- Mongoose schemas and validations.
- Database operations such as creating, retrieving, and updating records.

### Activity 5: Authentication and Quiz Workflow Analysis

**Objective:** Understand student and admin authentication and the complete quiz workflow.

**Authentication:**
- Student registration and login.
- Admin login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and role-based access.

**Student workflow:**
1. Register and log in.
2. Browse available courses.
3. Enroll in a course.
4. View available quizzes.
5. Attempt a quiz and submit answers.
6. View the score and correct answers.
7. Review previous quiz results.

**Admin workflow:**
1. Log in as an administrator.
2. Add and manage courses.
3. Manage quizzes.
4. View student results.

### Additional Findings and Limitations

The analysis identified areas that could be improved:

- Quiz timer enforcement should be handled on the server, not only in the browser.
- Repeated quiz submissions may create multiple result records.
- Student registration and course limits may need stronger protection against simultaneous requests.
- Deleting courses should also account for related quizzes and enrollment references.
- Invalid IDs and missing records should have consistent error handling.
- Expired JWT tokens should be handled consistently in the frontend.
- Input validation could be strengthened.
- Login rate limiting could help prevent repeated unauthorized attempts.
- Automated tests could be added to improve reliability.

**Note:** These are findings and improvement suggestions from the analysis. They should not be considered fixed unless the corresponding code changes have been implemented and tested.

### Conclusion

Code0 was used as an analysis assistant to understand the architecture, frontend, backend, database, authentication, and quiz workflows of the E-Learning Quiz Platform. These activities helped improve understanding of the MERN stack implementation and identify possible improvements.

## Future Improvements

- Deploy the application online.
- Add more courses and quizzes.
- Improve the user interface.
- Add detailed student performance analytics.
- Introduce additional quiz management features.

## GitHub Repository

https://github.com/nallaashritha96-hub/E-Learning-Quiz-Platform

## Video Demo

https://drive.google.com/file/d/1bIClFjrAxLvRM6VTCk2nl1hZilDeGEUg/view?usp=sharing

## Author

Developed as a MERN-stack E-Learning Quiz Platform project.