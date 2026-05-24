const errorHandler = require("./error/errorHandler.js")
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { AppDataSource } = require("./data-source.js");
const routes = require('./controllers/')
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const seedDoctors = require("./seeds/doctor.seed.js")
// middlewares
app.use(cors({
  origin: ['http://127.0.0.1:5500', 'http://localhost:5500'], // фронт
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true
}));

app.use(express.json());   // парсинг JSON
app.use("/api", routes)
app.use(errorHandler);
AppDataSource.initialize()
  .then(() => {
    seedDoctors();
    console.log("📦 PostgreSQL connected");

    // start server
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
  })
  .catch((err) => {
    console.error("❌ DB error:", err);
  });


