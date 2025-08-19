const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  course_id: String, // Unique ID
  title: String, // Course Name
  code: String, // Course Code
  university: {
    code: String, // University Code
    name: String, // University Name
  },
  department: String, // Department/School
  discipline: String, // Discipline/Major
  specialization: String, // Specialization
  level: String, // Course Level
  description: String, // Overview/Description
  duration: Number, // Duration (Months)
  professor: {
    name: String, // Professor Name
    email: String, // Professor Email
  },
  tuition: {
    firstYear: String, // 1st Year Tuition Fee
    total: String, // Total Tuition Fee
    currency: String, // Tuition Fee Currency
  },
  deadlines: {
    domestic: String, // Domestic Application Deadline
    international: String, // International Application Deadline
  },
  url: String, // Course URL
});

const Courses = mongoose.model("Courses", courseSchema);

module.exports = Courses;
