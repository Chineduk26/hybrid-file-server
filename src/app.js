const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const fileRoutes = require("./routes/fileRoute");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/uploads", express.static("src/uploads"));

app.use("/api/files", fileRoutes);

module.exports = app;