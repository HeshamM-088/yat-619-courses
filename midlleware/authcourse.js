const auth_course = (req, res, next) => {
  const secretWord = req.headers.authorization;

  if (secretWord == "hesham") {
    next();
  } else {
    res.status(401).json({
      message: "unAuthorized !!",
      data: null,
    });
  }
};

module.exports = auth_course;
