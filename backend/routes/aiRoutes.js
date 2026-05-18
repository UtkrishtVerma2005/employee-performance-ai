const express = require("express");

const router = express.Router();

const {
  getRecommendation
} = require("../controllers/aiController");


// AI Recommendation
router.post(
  "/recommend",
  getRecommendation
);

module.exports = router;