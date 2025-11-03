const courses = require("../../model/data");

const add_new_course = (req, res) => {
  res.status(201).json({
    message: "course added success",
    data: [...courses, req.body],
  });
};

module.exports = add_new_course;
