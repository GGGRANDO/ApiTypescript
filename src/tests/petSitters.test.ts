import request from "supertest";
import app from "../app";
import { AppDataSource } from "../config/datasource";
import { Users } from "../entities/Users";
import { PetSitters } from "../entities/PetSitters";

let petSitterId: number;

beforeAll(async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const userRepo = AppDataSource.getRepository(Users);
  const petSitterRepo = AppDataSource.getRepository(PetSitters);

  const user = userRepo.create({
    login: `testuser_${Date.now()}`,
    password: "123456",
  });
  await userRepo.save(user);

  const petSitter = petSitterRepo.create({
    nome: "Fido Care",
    idade: 30,
    endereco: "Rua Teste, 123",
    valorHora: 50,
    user: user,
  });
  await petSitterRepo.save(petSitter);

  petSitterId = petSitter.id;
});

afterAll(async () => {
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
});

describe("PetSitters API (sem autenticação)", () => {
  it("deve listar todos os PetSitters", async () => {
    const res = await request(app).get("/api/petsitters");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("deve buscar PetSitter por ID", async () => {
    const res = await request(app).get(`/api/petsitters/${petSitterId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id", petSitterId);
    expect(res.body).toHaveProperty("nome", "Fido Care");
  });
});
