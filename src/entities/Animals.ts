import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Users } from "./Users";

@Entity("animals")
export class Animals {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column()
  especie!: string;

  @ManyToOne(() => Users, (user) => user.pets, { onDelete: "CASCADE" })
  owner!: Users;
}
