const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 CONNECT TO MONGODB
mongoose.connect("mongodb://127.0.0.1:27017/taskApp")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.use("/tasks", require("./routes/tasks"));
app.get("/", (req, res) => {
  res.send("Backend is running");
});
app.use("/auth", require("./routes/auth"));

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
