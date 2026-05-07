const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job"
    },
    jobTitle: String,
    company: String,
    employerEmail: String,

    firstName: String,
    lastName: String,
    dob: String,
    collegeName: String,
    experience: String,
    email: String,
    qualification: String,
    passOutYear: String,
    percentage: String,
    mobile: String,
    message: String,

    resume: String,

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);