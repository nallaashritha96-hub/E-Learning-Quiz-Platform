
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { getUser } from "../App";

export default function Courses() {
  const user = getUser();

  const [courses, setCourses] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [selected, setSelected] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadCourses() {
    try {
      const { data } = await api.get("/courses");
      setCourses(data.courses);
    } catch (err) {
      setError("Could not load courses");
    }
  }

  useEffect(() => {
    loadCourses();
  }, []);

  // Admin adds course
  async function addCourse(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const { data } = await api.post("/courses", {
        title,
        description
      });

      setMessage(data.message);
      setTitle("");
      setDescription("");

      loadCourses();

    } catch (err) {
      setError(
        err.response?.data?.message || "Could not add course"
      );
    }
  }

  // Student enrolls
  async function enroll(id) {
    try {
      const { data } = await api.post(
        `/courses/${id}/enroll`
      );

      setMessage(data.message);
      setError("");

    } catch (err) {
      setError(
        err.response?.data?.message || "Enrollment failed"
      );
    }
  }

  // Display quizzes for selected course
  async function viewQuizzes(id) {
    alert("View Quizzes button clicked! Course ID: " + id);

    setSelected(id);
    setError("");
    setMessage("");

    try {
      const { data } = await api.get(`/quizzes/course/${id}`);
      console.log("Quiz response:", data);
      setQuizzes(data.quizzes || []);
    } catch (err) {
      console.log("Quiz error:", err);
      setQuizzes([]);
      setError(err.response?.data?.message || "Could not load quizzes");
    }
  }

  // Admin deletes course
  async function deleteCourse(id) {
    if (!window.confirm("Delete this course?")) return;

    try {
      await api.delete(`/courses/${id}`);

      setMessage("Course deleted");
      setQuizzes([]);
      setSelected("");

      loadCourses();

    } catch (err) {
      setError("Could not delete course");
    }
  }

  return (
    <div>
      <h1>Available Courses</h1>
      <p>Maximum 3 courses are available.</p>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      {user?.role === "admin" && (
        <div className="card">
          <h2>Add Course ({courses.length}/3)</h2>

          <form onSubmit={addCourse}>
            <input
              placeholder="Course name"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />

            <input
              placeholder="Course description"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />

            <button
              type="submit"
              disabled={courses.length >= 3}
            >
              Add Course
            </button>
          </form>
        </div>
      )}

      <div className="course-grid">
        {courses.map(course => (
          <div className="card" key={course._id}>
            <h2>{course.title}</h2>
            <p>{course.description}</p>

            {user?.role === "student" && (
              <button onClick={() => enroll(course._id)}>
                Enroll
              </button>
            )}

            <button
              onClick={() => viewQuizzes(course._id)}
            >
              View Quizzes
            </button>

            {user?.role === "admin" && (
              <button
                className="danger"
                onClick={() => deleteCourse(course._id)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {user?.role === "admin" && selected && (
        <QuizCreator
          courseId={selected}
          onDone={() => viewQuizzes(selected)}
        />
      )}

      {selected && (
        <div className="card">
          <h2>Available Quizzes</h2>

          {quizzes.length === 0 ? (
            <p>No quizzes available yet.</p>
          ) : (
            quizzes.map(quiz => (
              <div key={quiz._id} className="quiz-row">
                <span>
                  {quiz.title} ({quiz.questions.length} questions)
                </span>

                {user?.role === "student" && (
                  <Link to={`/quiz/${quiz._id}`}>
                    Attempt Quiz
                  </Link>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// Admin creates quiz and questions
function QuizCreator({ courseId, onDone }) {
  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("0");
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState("");

  function addQuestion() {
    if (
      !question.trim() ||
      options.some(option => !option.trim())
    ) {
      setError("Enter the question and all four options");
      return;
    }

    setQuestions([
      ...questions,
      {
        question,
        options,
        correctAnswer: Number(correctAnswer)
      }
    ]);

    setQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectAnswer("0");
    setError("");
  }

  async function saveQuiz(e) {
    e.preventDefault();
    setError("");

    if (!questions.length) {
      setError("Add at least one question");
      return;
    }

    try {
      await api.post("/quizzes", {
        title,
        courseId,
        questions
      });

      alert("Quiz created successfully!");

      setTitle("");
      setQuestions([]);

      onDone();

    } catch (err) {
      setError(
        err.response?.data?.message || "Quiz creation failed"
      );
    }
  }

  return (
    <div className="card">
      <h2>Create Quiz</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={saveQuiz}>
        <label>Quiz Name</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Example: Python Basics"
          required
        />

        <label>Question</label>
        <input
          value={question}
          onChange={e => setQuestion(e.target.value)}
          placeholder="Enter question"
        />

        {options.map((option, index) => (
          <div key={index}>
            <label>Option {index + 1}</label>
            <input
              value={option}
              onChange={e =>
                setOptions(
                  options.map((item, i) =>
                    i === index ? e.target.value : item
                  )
                )
              }
            />
          </div>
        ))}

        <label>Correct Answer</label>
        <select
          value={correctAnswer}
          onChange={e => setCorrectAnswer(e.target.value)}
        >
          <option value="0">Option 1</option>
          <option value="1">Option 2</option>
          <option value="2">Option 3</option>
          <option value="3">Option 4</option>
        </select>

        <button type="button" onClick={addQuestion}>
          Add Question
        </button>

        <p>Questions added: {questions.length}</p>

        <button type="submit">Save Quiz</button>
      </form>
    </div>
  );
}
