import express from "express";
import {
  analyzeAndCreateString,
  getAllStrings,
  getStringByValue,
  deleteString,
  filterByNaturalLanguage
} from "../controllers/stringController.js";

const router = express.Router();

router.post("/", analyzeAndCreateString);
router.get("/", getAllStrings);
router.get("/filter-by-natural-language", filterByNaturalLanguage);
router.get("/:string_value", getStringByValue);
router.delete("/:string_value", deleteString);

export default router;
