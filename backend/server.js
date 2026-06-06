const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const courseRoutes = require("./routes/courseRoutes");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/courses", courseRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("StudyHub Backend Running");
});

// Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});