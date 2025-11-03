const get_single_course = (req, res) => {
  const { courseId: id } = req.params;

  res.status(200).json({
    message: "course found",
    data: id,
  });
};

module.exports = get_single_course;
