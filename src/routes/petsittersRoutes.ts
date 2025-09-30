import { Router } from "express";
import { PetSitterController } from "../controllers/PetSittersController";
import { authMiddleware } from "../middleware/authMiddleware"; 

const router = Router();

router.post("/", authMiddleware, PetSitterController.create);
router.get("/", PetSitterController.getAll);
router.get("/:id", PetSitterController.getById);
router.put("/:id", authMiddleware, PetSitterController.update);
router.delete("/:id", authMiddleware, PetSitterController.delete);

export default router;
