const multer = require("multer");
const path = require("path");
const AppError = require("../utils/AppError");

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Save files in /uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

// File filter for CSV only
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext === ".csv" && file.mimetype === "text/csv") {
    cb(null, true); // Accept the file
  } else {
    cb(new AppError("Only .csv files are allowed!", 405), false);
  }
};

// Final multer options
const multerOptions = {
  storage,
  fileFilter,
};

module.exports = multer(multerOptions).single("file");
