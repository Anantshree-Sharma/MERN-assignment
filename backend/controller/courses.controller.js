//core modules
const fs = require("fs");

//npm modules
const csvParser = require("csv-parser");

//local modules
const AppError = require("../utils/AppError");
const Courses = require("../models/course.model");
const multer = require("multer");

exports.handleUpload = async (req, res) => {
  try {
    if (!req.file) {
      throw new AppError("No file uploaded", 400);
    }

    const courses = [];

    fs.createReadStream(req.file.path)
      .pipe(csvParser())
      .on("data", (row) => {
        const course = mapCsvRowToCourse(row);
        courses.push(course);
      })
      .on("end", async () => {
        await Courses.insertMany(courses);
        res.status(201).json({ msg: "upload successfull" });
      });
  } catch (err) {
    console.log(err);
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    } else if (err instanceof multer.MulterError) {
      res.status(500).json({ error: "Something went wrong" });
    }
    res.status(500).json({ error: "Something went wrong" });
  }
};

exports.handleSearch = async (req, res) => {
  const { title } = req.body;
  try {
    if (!title) {
      throw new AppError("input field is emplty", 400);
    }

    const course = await Courses.findOne({ title });

    if (!course) {
      throw new AppError("Not Found", 404);
    }

    res.status(200).json({ course });
  } catch (err) {
    console.log(err);
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }

    res.status(500).json({ error: "Something went wrong" });
  }
};

// for mapping csv
function mapCsvRowToCourse(row) {
  return {
    course_id: row["Unique ID"],
    title: row["Course Name"],
    code: row["Course Code"],
    university: {
      code: row["University Code"],
      name: row["University Name"],
    },
    department: row["Department/School"],
    discipline: row["Discipline/Major"],
    specialization: row["Specialization"],
    level: row["Course Level"],
    description: row["Overview/Description"],
    duration: Number(row["Duration (Months)"]) || null,
    professor: {
      name: row["Professor Name"],
      email: row["Professor Email"],
    },
    tuition: {
      firstYear: row["1st Year Tuition Fee"],
      total: row["Total Tuition Fee"],
      currency: row["Tuition Fee Currency"],
    },
    deadlines: {
      domestic: row["Domestic Application Deadline"],
      international: row["International Application Deadline"],
    },
    url: row["Course URL"],
  };
}
