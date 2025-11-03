const express = require("express");
const get_all_courses = require("../../controllers/courses/getAllCourses");
const add_new_course = require("../../controllers/courses/addNewCourse");
const get_single_course = require("../../controllers/courses/getSingleCourse");
const auth_course = require("../../midlleware/authcourse");
const router = express.Router();

router.get("/", get_all_courses);

router.get("/:courseId", get_single_course);

router.post("/", auth_course, add_new_course);

module.exports = router;
