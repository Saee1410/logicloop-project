require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./mongo");

const Problem = require("./models/Problem");

const problemRoutes = require("./routes/problemRoutes");
const authRoutes = require("./routes/auth");
const compilerRoutes = require("./routes/compilerRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// DB connect
connectDB();

// routes
app.use("/api/problems", problemRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/compiler", compilerRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server started on port ${PORT}`)
);

