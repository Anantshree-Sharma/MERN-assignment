//npm modules
const express = require("express");

//local modules
const signupValidation = require("../validations/admin.validation");
const authentication = require("../middlewares/auth");

const {
  handleSignup,
  handleLogin,
  handleLogout,
} = require("../controller/admin.controller");

const adminRouter = express.Router();

adminRouter.post("/admin/signup", signupValidation, handleSignup);

adminRouter.post("/admin/login", handleLogin);

adminRouter.post("/admin/logout", authentication, handleLogout);

module.exports = adminRouter;
