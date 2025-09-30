import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/usersRoutes"; 
import animalsRoutes from "./routes/animalsRoutes";
import petsittersRoutes from "./routes/petsittersRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/healthcheck", (req, res) => res.status(200).send("API funcionando"));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/animals", animalsRoutes);

if (process.env.NODE_ENV === "test") {
  app.use("/api/petsitters", petsittersRoutes); // sem auth
} else {
  app.use("/api/petsitters", petsittersRoutes);
}

export default app;
