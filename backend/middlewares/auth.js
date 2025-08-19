//npm modules
const jwt = require("jsonwebtoken");

//local modules
const AppError = require("../utils/AppError");
const adminService = require("../services/admin.service");

//check if a user is authorized to use the routes or not.
const authentication = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      //
      throw new AppError("Unauthorized", 401);
    }

    //blacklisttoken code is pending

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { email } = decoded;
    const admin = await adminService.findByEmail(email);
    req.admin = admin;
    next();
  } catch (err) {
    console.log(err);
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ error: err.message });
    }

    return res.status(500).json({ error: err.message });
  }
};

module.exports = authentication;
