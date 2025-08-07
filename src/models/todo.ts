import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  UpdateDateColumn
} from "typeorm";
import { ITodo, status, priority } from "../interface/todo.interface";
import { User } from "./user";
import { IsOptional } from "class-validator";

@Entity("todo")
export class Todo implements ITodo {

  @PrimaryColumn({ type: 'uuid', unique: true, default: () => 'gen_random_uuid()' })
  id: string;

  @Column({ type: 'text' })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'enum', enum: status })
  status: status;

  @Column({ type: 'enum', enum: priority })
  priority: priority; // ✅ Fixed typo

  @Column()
  userId: string; // ✅ consistent name

  @IsOptional()
  @CreateDateColumn({ name: "expectedCompletion"})
  expectedCompletion?: Date | undefined;

  @ManyToOne(() => User, (user) => user.todos, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: "userId" }) // ✅ should match `userId` column
  user: User;

  @Column({ type: 'boolean', default: false })
  is_deleted: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' }) // ✅ Correct decorator
  updatedAt: Date;
}
