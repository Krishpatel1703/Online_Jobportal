const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: String,
    company: String,
    location: String,
    salary: String,
    type: String,
    description: String,
    skills: [String],

    companyEmail: String,
    companyPhone: String,
    companyWebsite: String,
    companyAddress: String,
    companyHR: String,
    companyIndustry: String,

    employerEmail: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);