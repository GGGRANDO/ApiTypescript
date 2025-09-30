import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/", (req, res) => {
  res.send("Lista de usuários pública");
});

router.post("/", authMiddleware, (req, res) => {
  res.send("Usuário criado (precisa de token válido)");
});

export default router;
