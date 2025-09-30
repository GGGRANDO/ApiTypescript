import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from "typeorm";
import { Users } from "./Users";

@Entity({ name: "petsitters" })
export class PetSitters {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column()
  idade!: number;

  @Column()
  endereco!: string;

  @Column("decimal", { precision: 10, scale: 2 })
  valorHora!: number;

  @Column({ type: "decimal", precision: 2, scale: 1, default: 0 })
  avaliacao!: number;

  @ManyToOne(() => Users, (user) => user.petSitters)
  user!: Users; 

  @CreateDateColumn()
  createdAt!: Date;

}
