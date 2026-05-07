const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");

dotenv.config();

const app = express();
const uploadsDir = path.join(__dirname, "uploads");
const PORT = process.env.PORT || 5000;

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadsDir));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));

mongoose.set("strictQuery", true);

if (!process.env.MONGO_URI) {
  console.warn("MONGO_URI is missing. Add it to backend/.env before using database routes.");
} else {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.error("MongoDB connection failed:", err.message));
}

app.get("/", (req, res) => {
  res.send("JobNest Backend Running");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    service: "JobNest API",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Server Started at PORT: ${PORT}`);
});
