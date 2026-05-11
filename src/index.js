require("dotenv").config();

const app = require("./app");
const db = require("./model");

const PORT = process.env.PORT || 5000;

db.sequelize.sync().then(() => {

  console.log("Database connected");

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on ${PORT}`);
  });

}).catch((err) => {
  console.error(err);
});