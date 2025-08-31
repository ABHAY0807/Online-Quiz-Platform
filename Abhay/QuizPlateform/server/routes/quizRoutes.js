const express = require('express');
const router = express.Router();
const Quiz = require("../models/Quiz");
const User = require("../models/User");
const Result = require("../models/Result");
const { authMiddleware } = require("../middleware/authMiddleware");

router.get("/leaderboard", async (req, res) => {
  try {
    const results = await Result.find()
      .populate("user", "username")
      .populate("quiz", "title")
      .sort({ score: -1 });
      console.log(results);
      
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});



// 🟢 Create Quiz
router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { title, questions } = req.body;

    const quiz = new Quiz({
      title,
      questions, // Already contains questionText, options, answer
      createdBy: req.user.id,
    });

    await quiz.save();
    res.status(201).json({ message: "Quiz created", quiz });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// 🟢 Get all quizzes
router.get("/all", async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 🟢 Get quiz by ID
router.get("/:id", async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ message: "Error fetching quiz" });
  }
});

// 🟢 Submit score
router.post("/submitscore", authMiddleware, async (req, res) => {
  try {
    const { quizId, score } = req.body;
    const userId = req.user.id;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    const result = await Result.create({
      user: userId,
      quiz: quiz._id,
      score,
      total: quiz.questions.length,
    });

    res.status(201).json({ message: "Result saved", result });
  } catch (err) {
    console.error("Error submitting score:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
