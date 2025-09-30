import { Router } from "express";
import { AnimalsController } from "../controllers/AnimalsController";
import { authMiddleware } from "../middleware/authMiddleware"; 

const router = Router();

router.post("/", authMiddleware, AnimalsController.create);
router.put("/:id", authMiddleware, AnimalsController.update);
router.delete("/:id", authMiddleware, AnimalsController.delete);

router.get("/", AnimalsController.getAll);
router.get("/:id", AnimalsController.getById);

export default router;
