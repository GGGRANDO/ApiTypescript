import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { Users } from "../entities/Users";   
import { Animals } from "../entities/Animals"; 
import { PetSitters } from "../entities/PetSitters";

dotenv.config();

const isTest = process.env.NODE_ENV === "test";

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.NODE_ENV === 'test' ? process.env.DB_TEST_NAME : process.env.DB_NAME,
  synchronize: true,
  dropSchema: process.env.NODE_ENV === 'test', 
  logging: true,
  entities: [Users, Animals, PetSitters],
  migrations: ['../migrations/*.ts'],
})
