const sequelize = require("../config/db");
const File = require("./files");

const db = {
  sequelize,
  File
};

module.exports = db;