require("reflect-metadata");
require("dotenv").config();

const { DataSource } = require("typeorm");
const User = require("./repository/User");
const Visit = require("./repository/Visit");
const Doctor = require("./repository/Doctor");

const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  synchronize: true, // ⚠️ только для dev
  logging: false,
  entities: [User, Visit, Doctor],
});

module.exports = { AppDataSource };
