import { IsDateString, IsEnum, IsOptional, IsString } from "class-validator";
import { priority, status } from "../../interface/todo.interface";

export class UpdateTodoDTO{

    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsString()
    desc?: string;

    @IsOptional()
    @IsEnum({type: 'enum', enum: status})
    status?: string;

    @IsOptional()
    @IsEnum({type:'enum', enum: priority})
    priority?:string;

    @IsOptional()
    @IsDateString()
    expected_completion?:string;
}