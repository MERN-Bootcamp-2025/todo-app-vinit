
import { DataSource } from "typeorm";
import { Todo } from "../models/todo";
import { User } from "../models/user";
import bcrypt from "bcryptjs";
import{UserRole} from "../interface/user.interface"



export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'todoapp',
  synchronize: process.env.TYPEORM_SYNCHRONIZE === 'true' || true,
  logging: process.env.TYPEORM_LOGGING === 'true' || true,
  entities:[User , Todo] 
});


export const initializedDatabse = async (): Promise<void> =>{
    try{
        await AppDataSource.initialize();
        console.log("connected successfully");

        const adminExists = await AppDataSource.getRepository(User).count();
      
        if(adminExists === 0){
            const headAdmin = new User();
            headAdmin.name = process.env.HEAD_ADMIN_NAME!;
            headAdmin.email = process.env.HEAD_ADMIN_EMAIL!;

            const password = process.env.HEAD_ADMIN_PASSWORD;
            if(!password){
                throw new Error(
                  "HEAD_ADMIN_PASSWORD is not define" 
                )
            }
            headAdmin.password_hashed = await bcrypt.hash(password , 10);

            headAdmin.role = UserRole.ADMIN;
            headAdmin.invited_by = "system";

            await AppDataSource.getRepository(User).save(headAdmin);
            console.log("head admin created ");
        }

    }catch(error){
        console.log("error during database initialization",error)
        throw error;
    }
}

