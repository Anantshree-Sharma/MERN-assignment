// npm modules
const express = require("express");

//local modules
const {
  handleRecommendations,
} = require("../controller/recommendation.controller");

const recommendationRouter = express.Router();

recommendationRouter.post("/recommendations", handleRecommendations);

module.exports = recommendationRouter;
