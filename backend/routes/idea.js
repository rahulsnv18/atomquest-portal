const Idea = require("../models/Idea");
const express = require("express");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const existingGoals = await Idea.find();

if (existingGoals.length >= 8) {
  return res.status(400).json({
    success: false,
    message: "Maximum 8 goals allowed",
  });
}

const totalWeightage = existingGoals.reduce(
  (sum, goal) => sum + Number(goal.weightage || 0),
  0
);

if (Number(req.body.weightage) < 10) {
  return res.status(400).json({
    success: false,
    message: "Minimum weightage should be 10",
  });
}

if (totalWeightage + Number(req.body.weightage) > 100) {
  return res.status(400).json({
    success: false,
    message: "Total weightage cannot exceed 100",
  });
}

    const newIdea = new Idea(req.body);

await newIdea.save();

console.log(newIdea);

    res.status(200).json({
      success: true,
      message: "Idea saved successfully",
      data: req.body,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

router.get("/", async (req, res) => {
  try {

    const ideas = await Idea.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: ideas,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

router.put("/:id", async (req, res) => {
  try {

    const updatedIdea = await Idea.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      data: updatedIdea,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {

    await Idea.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Goal deleted successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;