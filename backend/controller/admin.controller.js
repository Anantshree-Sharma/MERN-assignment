//npm modules
const { validationResult } = require("express-validator");

//local modules
const AppError = require("../utils/AppError");
const User = require("../models/admin.model");
const BlacklistToken = require("../models/blacklistToken.model");
const adminService = require("../services/admin.service");

//signup controller
exports.handleSignup = async (req, res) => {
  try {
    const error = validationResult(req);

    if (!error.isEmpty()) {
      const err = error.array()[0].msg; //stores the topmost error msg

      throw new AppError(err, 401);
    }

    const { fullName, email, password } = req.body;

    const hashedPassword = await User.hashPassword(password);

    await adminService.createUser({
      fullName,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({ msg: "Admin created Successfully" });
  } catch (err) {
    console.log(err.message);
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    res.status(500).json({ error: "Something went wrong" });
  }
};

//login controller
exports.handleLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await adminService.findByEmailWithPassword(email); // stores email and password if exists

    if (!admin) {
      throw new AppError("Invalid email or password", 401);
    }

    const isMatch = await admin.comparePassword(password); //comparing password

    if (!isMatch) {
      throw new AppError("Invalid email or password", 401);
    }

    const token = admin.generateAuthToken();

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    });
    return res.status(200).json({ msg: "Login Successfull" });
  } catch (err) {
    console.log(err.message);
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    return res.status(500).json({ error: "Something went wrong" });
  }
};

//logout controller
exports.handleLogout = async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      throw new AppError("Authorized", 401);
    }
    await adminService.blacklistToken(token);
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    });

    return res.status(200).json({ msg: "Logout successfull" });
  } catch (err) {
    console.log(err.message);
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    return res.status(500).json({ error: "Something went wrong" });
  }
};
