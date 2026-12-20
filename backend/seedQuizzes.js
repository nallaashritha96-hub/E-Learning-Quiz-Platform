
import dotenv from "dotenv";
import mongoose from "mongoose";

import Course from "./models/Course.js";
import Quiz from "./models/Quiz.js";
import quizData from "./data/quizData.js";

dotenv.config();

// Escape special characters in course names
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function seedQuizzes() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully!");
    console.log("Database:", mongoose.connection.name);

    const allCourses = await Course.find({}, "title");

    console.log(
      "Available Courses:",
      allCourses.map(course => course.title)
    );

    for (const courseData of quizData) {

      // Match course name without considering uppercase/lowercase
      const course = await Course.findOne({
        title: {
          $regex: `^${escapeRegex(courseData.courseTitle.trim())}$`,
          $options: "i"
        }
      });

      if (!course) {
        console.log("Course not found:", courseData.courseTitle);
        continue;
      }

      console.log("Course matched:", course.title);

      for (const quizItem of courseData.quizzes) {

        const existingQuiz = await Quiz.findOne({
          title: quizItem.title,
          course: course._id
        });

        if (existingQuiz) {
          console.log("Quiz already exists:", quizItem.title);
          continue;
        }

        await Quiz.create({
          title: quizItem.title,
          course: course._id,
          questions: quizItem.questions
        });

        console.log("Quiz uploaded:", quizItem.title);
      }
    }

    console.log("Quiz upload completed!");

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB Disconnected.");
  }
}

seedQuizzes();
