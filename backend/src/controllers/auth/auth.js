const signUpScheme = require("../../scheme/signUpScheme.js")
const signInScheme = require("../../scheme/signInScheme.js")
const express = require("express");
const router = express.Router();
const { signIn, signUp, getProfile } = require("../../service/authService.js");
const validateFieldMiddleware = require("../../middleware/validateFieldMiddleware.js")
// Получить всех пользователей
const authMiddleware = require("../../middleware/authMiddleware")
router.post("/signin", validateFieldMiddleware(signInScheme), signIn);
// Создать нового пользователя
router.post("/signup", validateFieldMiddleware(signUpScheme), signUp);

router.get("/profile", authMiddleware, getProfile);

module.exports = router;