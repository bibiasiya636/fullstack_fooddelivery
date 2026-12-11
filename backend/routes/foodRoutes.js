
const express = require("express");
const Food = require("../models/Food");

const router = express.Router();
console.log("FOOD ROUTES FILE LOADED");
// Get all food items
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch food items",
    });
  }
});

// Add a new food item
router.post("/", async (req, res) => {
  try {
    const newFood = new Food(req.body);
    const savedFood = await newFood.save();

    res.status(201).json(savedFood);
  } catch (error) {
    res.status(400).json({
      message: "Failed to add food item",
      error: error.message,
    });
  }
});

module.exports = router;
