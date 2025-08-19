//npm modules
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

//local modules
const dbConnect = require("./config/db");
const adminRouter = require("./routes/admin.routes");
const recommendationRouter = require("./routes/recommendation.route");
const coursesRouter = require("./routes/courses.route");

const app = express();
app.use(cors({ origin: "http://localhost:9002", credentials: true }));
app.use(cookieParser());
app.use(express.json());

app.use("/api", adminRouter);
app.use("/api", recommendationRouter);
app.use("/api", coursesRouter);

const PORT = process.env.PORT;

dbConnect(() => {
  app.listen(PORT, () => {
    console.log(`Server running on : http://localhost:${PORT} `);
  });
});
