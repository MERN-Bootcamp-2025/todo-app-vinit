import { IsEmail, IsEnum, IsString } from "class-validator";
import { UserRole } from "../../interface/user.interface";

export class InviteUserDto {
  @IsEmail()
    email:string;

    @IsEnum({type: "role", enum: UserRole})
    role:string;

    @IsString()
    name:string;
}
