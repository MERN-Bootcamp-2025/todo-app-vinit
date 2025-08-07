import { Service } from "typedi";
import { AppDataSource } from "../config/database";
import{User} from "../models/user"
import { Repository } from "typeorm";

@Service()
export class UserService{

    private useRepository : Repository<User>;

    constructor(){
       this.useRepository = AppDataSource.getRepository(User)
    }

    async getAllUser():Promise<User[]>{
        return await this.useRepository
        .find()
    }
}