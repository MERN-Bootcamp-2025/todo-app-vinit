import { Service } from "typedi";
import { DeepPartial, Repository } from "typeorm";
import{User} from "../models/user"
import { AppDataSource } from "../config/database";
import bcrypt from "bcryptjs"
import { sendInviteEmail } from "../common/util/email.utill";
import { UserRole } from "../interface/user.interface";


@Service()
export default class InviteService{

  private userRepository:Repository<User>;

  constructor(){
    this.userRepository=AppDataSource.getRepository(User);
  }

  async inviteUser(inviter : User ,dto :{
    name:string,
    email:string,
    role:string
  }){

    const existing = await this.userRepository.findOne({where:{email:dto.email}});
    if(existing) throw new Error("User already exists")

        const dummyPassword = Math.random().toString(36).slice(-10);
        const hashedPassword = await bcrypt.hash(dummyPassword,10);

        const newUser =this.userRepository.create({
            name:dto.name,
            email:dto.email,
            role:dto.role as UserRole,
            password_hashed:hashedPassword,
            invited_by:inviter.id,
        })as DeepPartial<User>;

        await this.userRepository.save(newUser);
        await sendInviteEmail(dto.email,dummyPassword);

        return {message :"user invited success" ,email:dto.email}
  }



}