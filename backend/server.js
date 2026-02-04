require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./mongo");

const problemRoutes = require("./routes/problems");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

// DB connect
connectDB();

// routes
app.use("/api/problems", problemRoutes);
app.use("/api/auth", authRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server started on port ${PORT}`)
);

