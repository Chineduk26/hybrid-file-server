const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const File = sequelize.define("File", {
  filename: {
    type: DataTypes.STRING,
    allowNull: false
  },

  originalName: {
    type: DataTypes.STRING,
    allowNull: false
  },

  mimeType: {
    type: DataTypes.STRING
  },

  size: {
    type: DataTypes.INTEGER
  },

  syncStatus: {
    type: DataTypes.STRING,
    defaultValue: "pending"
  }
});

module.exports = File;