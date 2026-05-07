const express = require("express");
const Job = require("../models/job");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { title, company, location } = req.body;

    if (!title || !company || !location) {
      return res.status(400).json({
        success: false,
        message: "Title, company, and location are required"
      });
    }

    const job = await Job.create(req.body);

    res.status(201).json({
      success: true,
      message: "Job posted successfully",
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Job post failed",
      error: error.message
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const { keyword, location } = req.query;

    let query = {};

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { company: { $regex: keyword, $options: "i" } },
        { skills: { $regex: keyword, $options: "i" } }
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Jobs fetch failed",
      error: error.message
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.json({
      success: true,
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Job fetch failed",
      error: error.message
    });
  }
});

module.exports = router;
