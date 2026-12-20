
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import { getUser } from "../App";

const QUIZ_DURATION = 8 * 60 * 1000;

export default function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = getUser();
  const userKey = user?._id || user?.id || user?.email || "student";
  const timerKey = `quiz_deadline_${userKey}_${id}`;

  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [review, setReview] = useState(null);
  const [score, setScore] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deadline, setDeadline] = useState(null);
  const [timeLeft, setTimeLeft] = useState(480);

  const submittedRef = useRef(false);

  // Load quiz and start or restore timer
  useEffect(() => {
    api.get(`/quizzes/${id}`)
      .then(({ data }) => {
        setQuiz(data.quiz);
        setAnswers(
          Array(data.quiz.questions.length).fill(-1)
        );

        let savedDeadline = Number(
          localStorage.getItem(timerKey)
        );

        if (!savedDeadline || Number.isNaN(savedDeadline)) {
          savedDeadline = Date.now() + QUIZ_DURATION;
          localStorage.setItem(timerKey, savedDeadline);
        }

        setDeadline(savedDeadline);
        setTimeLeft(
          Math.max(0, Math.ceil((savedDeadline - Date.now()) / 1000))
        );
      })
      .catch(() => setError("Could not load quiz"));
  }, [id, timerKey]);

  // Submit quiz
  async function submitQuiz() {
    if (submittedRef.current || !quiz || review) {
      return;
    }

    submittedRef.current = true;
    setSubmitting(true);
    setError("");

    try {
      const { data } = await api.post(
        `/quizzes/${id}/submit`,
        { answers }
      );

      if (!data.result || !data.review) {
        throw new Error("Invalid result received from server");
      }

      setScore(data.result);
      setReview(data.review);

      localStorage.removeItem(timerKey);

    } catch (err) {
      submittedRef.current = false;

      setError(
        err.response?.data?.message ||
        err.message ||
        "Submission failed"
      );

    } finally {
      setSubmitting(false);
    }
  }

  // Countdown timer and automatic submission
  useEffect(() => {
    if (deadline === null || review || !quiz) {
      return;
    }

    const updateTimer = () => {
      const remaining = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
      );

      setTimeLeft(remaining);

      if (remaining <= 0) {
        submitQuiz();
      }
    };

    updateTimer();

    const interval = setInterval(updateTimer, 500);

    return () => clearInterval(interval);
  }, [deadline, quiz, review, answers]);

  if (user?.role !== "student") {
    return <p>Only students can attempt quizzes.</p>;
  }

  if (error && !quiz) {
    return <p className="error">{error}</p>;
  }

  if (!quiz) {
    return <p>Loading quiz...</p>;
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  if (review && score) {
    return (
      <div className="card">
        <h1>Quiz Result</h1>

        <h2>
          Your Score: {score.score} / {score.total}
        </h2>

        {review.map((item, index) => (
          <div key={index} className="question">
            <h3>
              {index + 1}. {item.question}
            </h3>

            <p>
              Your Answer: {
                item.selectedAnswer === -1
                  ? "Not answered"
                  : item.options[item.selectedAnswer]
              }
            </p>

            <p>
              Correct Answer: {item.options[item.correctAnswer]}
            </p>

            <strong className={
              item.isCorrect ? "success" : "error"
            }>
              {item.isCorrect ? "Correct" : "Incorrect"}
            </strong>
          </div>
        ))}

        <button onClick={() => navigate("/results")}>
          View Previous Results
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>{quiz.title}</h1>

      <div
        style={{
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          backgroundColor: timeLeft <= 60 ? "#ffe0e0" : "#e5f1ff",
          color: timeLeft <= 60 ? "#c00000" : "#004080",
          fontWeight: "bold",
          fontSize: "20px",
          textAlign: "center"
        }}
      >
        Time Left: {minutes}:
        {String(seconds).padStart(2, "0")}
      </div>

      {error && <p className="error">{error}</p>}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitQuiz();
        }}
      >
        {quiz.questions.map((item, index) => (
          <div className="question" key={item._id || index}>
            <h3>
              {index + 1}. {item.question}
            </h3>

            {item.options.map((option, optionIndex) => (
              <label className="option" key={optionIndex}>
                <input
                  type="radio"
                  name={`question-${index}`}
                  checked={answers[index] === optionIndex}
                  disabled={submitting || timeLeft <= 0}
                  onChange={() =>
                    setAnswers(prev =>
                      prev.map((answer, i) =>
                        i === index ? optionIndex : answer
                      )
                    )
                  }
                />

                {option}
              </label>
            ))}
          </div>
        ))}

        <button
          type="submit"
          disabled={submitting || timeLeft <= 0}
        >
          {submitting ? "Submitting..." : "Submit Quiz"}
        </button>
      </form>
    </div>
  );
}
