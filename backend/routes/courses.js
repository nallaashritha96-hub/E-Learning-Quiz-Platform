
import express from "express";
import Course from "../models/Course.js";
import User from "../models/User.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Display all courses
router.get("/", protect, async (req, res) => {
  const courses = await Course.find();
  res.json({ courses });
});

// Admin adds a course
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        message: "Course title is required"
      });
    }

    if (await Course.countDocuments() >= 3) {
      return res.status(403).json({
        message: "Only 3 courses are allowed"
      });
    }

    const course = await Course.create({
      title: title.trim(),
      description: description || ""
    });

    res.status(201).json({
      message: "Course added successfully",
      course
    });

  } catch (error) {
    res.status(400).json({
      message: "Course already exists or could not be added"
    });
  }
});

// Student enrolls in a course
router.post("/:id/enroll", protect, async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({
        message: "Only students can enroll"
      });
    }

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: {
        enrolledCourses: course._id
      }
    });

    res.json({
      message: "Course enrollment successful"
    });

  } catch (error) {
    res.status(400).json({
      message: "Enrollment failed"
    });
  }
});

// Admin deletes a course
router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);

  res.json({
    message: "Course deleted"
  });
});

export default router;
