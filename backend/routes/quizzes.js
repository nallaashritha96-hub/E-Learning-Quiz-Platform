
import express from "express";
import Quiz from "../models/Quiz.js";
import Course from "../models/Course.js";
import Result from "../models/Result.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin creates a quiz
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, courseId, questions } = req.body;

    if (!title || !courseId || !questions?.length) {
      return res.status(400).json({
        message: "Enter quiz title, course and questions"
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    for (const q of questions) {
      if (
        !q.question?.trim() ||
        !Array.isArray(q.options) ||
        q.options.length !== 4 ||
        q.options.some(option => !String(option).trim()) ||
        !Number.isInteger(Number(q.correctAnswer)) ||
        Number(q.correctAnswer) < 0 ||
        Number(q.correctAnswer) > 3
      ) {
        return res.status(400).json({
          message: "Every question needs four options and one correct answer"
        });
      }
    }

    const quiz = await Quiz.create({
      title,
      course: courseId,
      questions
    });

    res.status(201).json({
      message: "Quiz created successfully",
      quiz
    });

  } catch (error) {
    res.status(400).json({
      message: "Quiz creation failed"
    });
  }
});

// Get quizzes belonging to a course
router.get("/course/:courseId", protect, async (req, res) => {
  try {
    const quizzes = await Quiz.find({
      course: req.params.courseId
    }).select("-questions.correctAnswer");

    res.json({ quizzes });

  } catch (error) {
    res.status(400).json({
      message: "Could not load quizzes"
    });
  }
});

// Student views their results
router.get("/results/mine", protect, async (req, res) => {
  try {
    const results = await Result.find({
      student: req.user._id
    })
      .populate("quiz", "title")
      .populate("course", "title")
      .sort({ createdAt: -1 });

    res.json({ results });

  } catch (error) {
    res.status(500).json({
      message: "Could not load results"
    });
  }
});

// Admin views all student results
router.get("/results/all", protect, adminOnly, async (req, res) => {
  try {
    const results = await Result.find()
      .populate("student", "name email")
      .populate("quiz", "title")
      .populate("course", "title")
      .sort({ createdAt: -1 });

    res.json({ results });

  } catch (error) {
    res.status(500).json({
      message: "Could not load student results"
    });
  }
});

// Get a quiz without revealing correct answers
router.get("/:id", protect, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .select("-questions.correctAnswer");

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found"
      });
    }

    res.json({ quiz });

  } catch (error) {
    res.status(400).json({
      message: "Invalid quiz"
    });
  }
});

// Student submits answers
router.post("/:id/submit", protect, async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        message: "Only students can submit quizzes"
      });
    }

    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found"
      });
    }

    const answers = req.body.answers;

    // -1 means the student did not answer that question
    if (
      !Array.isArray(answers) ||
      answers.length !== quiz.questions.length ||
      answers.some(a =>
        !Number.isInteger(a) || a < -1 || a > 3
      )
    ) {
      return res.status(400).json({
        message: "Invalid answers"
      });
    }

    let score = 0;

    quiz.questions.forEach((question, index) => {
      if (question.correctAnswer === answers[index]) {
        score++;
      }
    });

    const result = await Result.create({
      student: req.user._id,
      quiz: quiz._id,
      course: quiz.course,
      score,
      total: quiz.questions.length,
      answers
    });

    const review = quiz.questions.map((question, index) => ({
      question: question.question,
      options: question.options,
      selectedAnswer: answers[index],
      correctAnswer: question.correctAnswer,
      isCorrect: answers[index] === question.correctAnswer
    }));

    res.status(201).json({
      message: "Quiz submitted successfully",
      result,
      review
    });

  } catch (error) {
    console.log("Quiz submission error:", error);

    res.status(500).json({
      message: "Quiz submission failed"
    });
  }
});

export default router;
