import { Request, Response } from "express";
import { AppDataSource } from "../config/datasource";
import { Animals } from "../entities/Animals";
import { Users } from "../entities/Users";

const animalRepository = AppDataSource.getRepository(Animals);
const userRepository = AppDataSource.getRepository(Users);

export class AnimalsController {
  static async create(req: Request, res: Response) {
    try {
      const { nome, especie, ownerId } = req.body;

      const owner = await userRepository.findOneBy({ id: ownerId });
      if (!owner) {
        return res.status(404).json({ error: "User (owner) not found" });
      }

      const animal = animalRepository.create({ nome, especie, owner });
      await animalRepository.save(animal);

      return res.status(201).json(animal);
    } catch (err) {
      return res.status(500).json({ error: "Failed to create animal", details: err });
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const animals = await animalRepository.find({
        relations: ["owner"], 
      });
      return res.json(animals);
    } catch (err) {
      return res.status(500).json({ error: "Failed to fetch animals", details: err });
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const animal = await animalRepository.findOne({
        where: { id: Number(id) },
        relations: ["owner"],
      });

      if (!animal) return res.status(404).json({ error: "Animal not found" });
      return res.json(animal);
    } catch (err) {
      return res.status(500).json({ error: "Failed to fetch animal", details: err });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nome, especie } = req.body;

      const animal = await animalRepository.findOneBy({ id: Number(id) });
      if (!animal) return res.status(404).json({ error: "Animal not found" });

      animal.nome = nome ?? animal.nome;
      animal.especie = especie ?? animal.especie;

      await animalRepository.save(animal);

      return res.json(animal);
    } catch (err) {
      return res.status(500).json({ error: "Failed to update animal", details: err });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const animal = await animalRepository.findOneBy({ id: Number(id) });
      if (!animal) return res.status(404).json({ error: "Animal not found" });

      await animalRepository.remove(animal);
      return res.json({ message: "Animal deleted successfully" });
    } catch (err) {
      return res.status(500).json({ error: "Failed to delete animal", details: err });
    }
  }
}
