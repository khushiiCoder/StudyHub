const express = require("express");
const router = express.Router();

const Course = require("../models/Course");

// GET all courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD new course
router.post("/", async (req, res) => {
  try {
    const newCourse = new Course({
      title: req.body.title,
      description: req.body.description,
      image: req.body.image,
    });

    const savedCourse = await newCourse.save();

    res.status(201).json(savedCourse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;