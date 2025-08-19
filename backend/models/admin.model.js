//npm modules
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const adminSchema = mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },
  },
  { timestamps: true }
);

// static method for hashing password via bcrypt
adminSchema.statics.hashPassword = function (password) {
  return bcrypt.hash(password, 10);
};

// instance method for comaparing password via bcrypt
adminSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

// instance method for generating jwt tokens while logging in
adminSchema.methods.generateAuthToken = function () {
  return jwt.sign({ id: this._id, email: this.email }, process.env.JWT_SECRET);
};

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;
