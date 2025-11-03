const express = require("express");

const app = express(); //creating server

const courses_router = require("../routes/courses/courses");

require("dotenv").config();

const PORT = process.env.PORT || 7000;

app.use(express.json());

app.use("/api/v1/courses", courses_router);

app.use((req, res) => {
  res.status(404).json({
    message: "wrong routing",
    data: null,
  });
});

app.listen(PORT, (err) => {
  console.log(`Server runnig on port ${PORT}`);
});

module.exports = app;
