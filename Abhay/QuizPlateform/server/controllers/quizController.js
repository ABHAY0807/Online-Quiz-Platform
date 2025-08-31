const Score = require("../models/Score");

exports.submitScore = async (req, res) => {
  const { quizId, score } = req.body;
  const userId = req.userId;

  try {
    // Save the score
    const newScore = new Score({
      user: userId,
      quiz: quizId,
      score,
    });
    await newScore.save();

    res.status(200).json({ message: "Score submitted successfully!" });
  } catch (err) {
    console.error("Submit score error", err);
    res.status(500).json({ message: "Error submitting score" });
  }
};

