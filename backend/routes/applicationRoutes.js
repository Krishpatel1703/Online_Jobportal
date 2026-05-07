const express = require("express");
const Application = require("../models/application");
const Job = require("../models/job");
const upload = require("../middleware/upload");

const router = express.Router();

router.post("/apply/:jobId", upload.single("resume"), async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    const application = await Application.create({
      jobId: job._id,
      jobTitle: job.title,
      company: job.company,
      employerEmail: job.employerEmail || job.companyEmail,

      firstName: req.body.firstName,
      lastName: req.body.lastName,
      dob: req.body.dob,
      collegeName: req.body.collegeName,
      experience: req.body.experience,
      email: req.body.email,
      qualification: req.body.qualification,
      passOutYear: req.body.passOutYear,
      percentage: req.body.percentage,
      mobile: req.body.mobile,
      message: req.body.message,

      resume: req.file ? `/uploads/${req.file.filename}` : ""
    });

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Application submit failed",
      error: error.message
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      applications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Applications fetch failed",
      error: error.message
    });
  }
});

router.get("/employer/:email", async (req, res) => {
  try {
    const applications = await Application.find({
      employerEmail: req.params.email
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      applications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Employer applications fetch failed",
      error: error.message
    });
  }
});

router.get("/candidate/:email", async (req, res) => {
  try {
    const applications = await Application.find({
      email: req.params.email
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      applications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Candidate applications fetch failed",
      error: error.message
    });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({
      success: true,
      message: "Application status updated",
      application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Status update failed",
      error: error.message
    });
  }
});

module.exports = router;
