// backend/src/controllers/index.js
const { Router } = require("express");

const authRoutes = require("./auth/auth.js");
//import doctorRoutes from "./doctor/index.js";
const visitRoutes = require("./visit/visit.js");

const router = Router();

router.use("/auth", authRoutes);
//router.use("/doctors", doctorRoutes);
router.use("/cards", visitRoutes);

module.exports = router;