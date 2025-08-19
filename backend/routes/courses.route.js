//node modules
const express = require("express");

//local modules
const uploadCSV = require("../middlewares/multer");
const {
  handleUpload,
  handleSearch,
} = require("../controller/courses.controller");

const coursesRouter = express.Router();

coursesRouter.post("/courses/uploads", uploadCSV, handleUpload);
coursesRouter.post("/courses/search", handleSearch);

module.exports = coursesRouter;
