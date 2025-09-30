import { Users } from "../entities/Users";
import { AppDataSource } from "../config/datasource";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userRepository = AppDataSource.getRepository(Users);

export class AuthService {
  static async register(login: string, password: string) {
    const existingUser = await userRepository.findOne({ where: { login } });
    if (existingUser) throw new Error("Usuário já existe");

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = userRepository.create({ login, password: hashedPassword });
    await userRepository.save(user);
    return user;
  }

  static async login(login: string, password: string) {
    const user = await userRepository.findOne({ where: { login } });
    if (!user) throw new Error("Usuário não encontrado");

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) throw new Error("Senha inválida");

    const token = jwt.sign(
      { id: user.id, login: user.login },
      process.env.JWT_SECRET as string,
      { expiresIn: "1h" }
    );

    return { token };
  }
}
