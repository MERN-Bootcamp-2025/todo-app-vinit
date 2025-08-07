import { IsOptional } from "class-validator";
import { priority, status } from "../../interface/todo.interface";
export class CreateTodoDTO {
  title: string;
  description: string;
  status: status;
  priority: priority;
  
  @IsOptional()
  expected_completion?: Date;
}