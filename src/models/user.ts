

import { Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn } from "typeorm";
import { IUser, UserRole} from "../interface/user.interface"
import { Todo } from "./todo";

@Entity("user")
export class User implements IUser {
 


  @PrimaryColumn({ type: 'uuid', unique: true, default: () => 'gen_random_uuid()' })
  id: string;

  @Column({ type: 'text' })
  name: string;

  @Column({ type: 'text', unique: true })
  email: string;

  @Column({ type: 'text' })
  password_hashed: string;

  @Column({ type: 'enum', enum: UserRole })
  role: UserRole;

  @OneToMany(()=>Todo, (todo)=>todo.userId)
  todos: Todo[]

   @Column({ type: 'text' })
  invited_by: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @CreateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}