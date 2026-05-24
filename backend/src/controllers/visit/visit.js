const express = require("express");
const router = express.Router();
const { getVisits, createVisit, getVisitById, updateVisit, deleteVisit, searchVisit } = require("../../service/visitService.js");
const authMiddleware = require("../../middleware/authMiddleware.js")
const validateFieldMiddleware = require("../../middleware/validateFieldMiddleware.js")
const { visitCardSchema } = require("../../scheme/cardScheme.js")
// Создать новый визит
router.post("/", authMiddleware, validateFieldMiddleware(visitCardSchema), createVisit);

router.get("/search", authMiddleware, searchVisit)

router.get("/:id", authMiddleware, getVisitById)

router.delete("/:id", authMiddleware, deleteVisit)

router.put("/:id", authMiddleware, validateFieldMiddleware(visitCardSchema),updateVisit)

// Получить все визиты
router.get("/", authMiddleware, getVisits);

module.exports = router;
