//local modules
const AppError = require("../utils/AppError");

exports.handleRecommendations = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      throw new AppError("field empty", 400);
    }
    //placeholder for Gemini API call
    // call Gemini with topics and skill levels
    //calling gemini ai  with  method : post and body: with a promptBody;
    //const recommendation = await callGeminiAPI({topics , skillLevel});

    // Mock Recommendations
    const recommendations = [
      {
        title: "Introduction to Artificial Intelligence",
        provider: "Coursera",
        level: "Beginner",
        duration: "6 weeks",
      },
      {
        title: "Machine Learning Crash Course",
        provider: "Google",
        level: "Intermediate",
        duration: "4 weeks",
      },
    ];

    res.status(200).json({ recommendations });
  } catch (err) {
    console.log(err);
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }

    res.status(500).json({ error: "Something went wrong" });
  }
};
