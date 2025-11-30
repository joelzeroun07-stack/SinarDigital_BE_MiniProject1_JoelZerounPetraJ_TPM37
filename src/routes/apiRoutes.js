import express from "express";
import { addFood, deleteFood } from "../controllers/apiController.js";
import validateFood from "../middlewares/validator.js";

const router = express.Router();

router.post("/add", validateFood, addFood);
router.delete("/delete/:id", deleteFood);

export default router;
