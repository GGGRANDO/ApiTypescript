import { Request, Response } from "express";
import { AppDataSource } from "../config/datasource";
import { PetSitters } from "../entities/PetSitters";
import { Users } from "../entities/Users";

const petsitterRepository = AppDataSource.getRepository(PetSitters);
const userRepository = AppDataSource.getRepository(Users);

export class PetSitterController {
  // Criar PetSitter
  static async create(req: Request, res: Response) {
    try {
      const { nome, idade, endereco, valorHora, userId } = req.body;

      const user = await userRepository.findOneBy({ id: userId });
      if (!user) return res.status(404).json({ error: "User not found" });

      const petSitter = petsitterRepository.create({
        nome,
        idade,
        endereco,
        valorHora,
        user,
      });

      await petsitterRepository.save(petSitter);
      return res.status(201).json(petSitter);
    } catch (err) {
      return res.status(500).json({ error: "Failed to create PetSitter", details: err });
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const petSitters = await petsitterRepository.find({ relations: ["user"] });
      return res.json(petSitters);
    } catch (err) {
      return res.status(500).json({ error: "Failed to fetch PetSitters", details: err });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const petSitter = await petsitterRepository.findOne({
        where: { id: Number(id) },
        relations: ["user"],
      });
      if (!petSitter) return res.status(404).json({ error: "PetSitter not found" });
      return res.json(petSitter);
    } catch (err) {
      return res.status(500).json({ error: "Failed to fetch PetSitter", details: err });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nome, idade, endereco, valorHora } = req.body;

      const petSitter = await petsitterRepository.findOneBy({ id: Number(id) });
      if (!petSitter) return res.status(404).json({ error: "PetSitter not found" });

      petSitter.nome = nome ?? petSitter.nome;
      petSitter.idade = idade ?? petSitter.idade;
      petSitter.endereco = endereco ?? petSitter.endereco;
      petSitter.valorHora = valorHora ?? petSitter.valorHora;

      await petsitterRepository.save(petSitter);
      return res.json(petSitter);
    } catch (err) {
      return res.status(500).json({ error: "Failed to update PetSitter", details: err });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const petSitter = await petsitterRepository.findOneBy({ id: Number(id) });
      if (!petSitter) return res.status(404).json({ error: "PetSitter not found" });

      await petsitterRepository.remove(petSitter);
      return res.json({ message: "PetSitter deleted successfully" });
    } catch (err) {
      return res.status(500).json({ error: "Failed to delete PetSitter", details: err });
    }
  }
}
