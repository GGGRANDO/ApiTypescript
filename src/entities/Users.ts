import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Animals } from "./Animals";
import { PetSitters } from "./PetSitters";   


@Entity({ name: "users" }) 
export class Users {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  login!: string;

  @Column()
  password!: string;

  @OneToMany(() => Animals, (animal) => animal.owner)
  pets!: Animals[];

  @OneToMany(() => PetSitters, (petSitter) => petSitter.user)
  petSitters!: PetSitters[];

}
