const courses = require("../../model/data");

const get_all_courses = (req, res) => {
  res.status(200).json({
    message: "success",
    data: courses,
  });
};

module.exports = get_all_courses;
