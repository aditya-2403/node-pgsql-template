const { Sequelize } = require("sequelize");
const dotenv = require("dotenv");

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: "postgres",
  }
);

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("DB connected successfully");
  } catch (err) {
    console.error("Unable to connect:", err);
  }
}

connectDB();

module.exports = sequelize;
