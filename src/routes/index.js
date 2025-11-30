import { Router } from "express";
import { home, formPage, listFoods } from "../controllers/apiController.js";

const router = Router();

router.get("/", home);
router.get("/add-food", formPage);
router.get("/foods", listFoods);

export default router;
