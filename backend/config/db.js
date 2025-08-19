//npm modules
require("dotenv").config();
const mongoose = require("mongoose");

const DB_URL = process.env.DB_URL;

console.log(DB_URL);

const dbConnect = async (callback) => {
  try {
    await mongoose.connect(DB_URL);
    console.log("db connection successfull");
    callback();
  } catch (error) {
    console.log("Error connecting to db : ", error.message);
    process.exit(1);
  }
};

module.exports = dbConnect;
