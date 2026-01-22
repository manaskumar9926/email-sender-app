const path = require("path");
const express = require("express");
const cors = require("cors");

const emailRoutes = require("./routes/emailRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();


app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST"],
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));


app.use("/api", emailRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "API running" });
});


// Serve frontend build files
app.use(express.static(path.join(__dirname, "../frontend/dist")));

// SPA fallback (MUST be last)
app.use((req, res) => {
  res.sendFile(
    path.join(__dirname, "../frontend/dist/index.html")
  );
});


app.use(errorHandler);

module.exports = app;
