import { Service } from "typedi";
import { Repository } from "typeorm";
import { User } from "../models/user";
import { AppDataSource } from "../config/database";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../common/util/jwt.util";

import bcrypt from 'bcryptjs'

@Service()
export class AuthService {
  private userRepository: Repository<User>;

  constructor() {
    this.userRepository = AppDataSource.getRepository(User);
  }

  async loginUser(email: string, password: string) {
    try {
      const user = await this.userRepository.findOne({
        where: { email },
      });

      if (!user) {
        throw { status: 404, message: "user not found" };
      }

      const isPasswordValid = await bcrypt.compare(password, user.password_hashed!);

      if (!isPasswordValid) {
        throw { status: 400, message: "invalid credentials" };
      }

      const payload = {
        id: user.id,
        email: user.email,
        role: user.role,
      };

      const accessToken = generateAccessToken(payload);
      const refreshToken = generateRefreshToken(payload);

      return {
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        accessToken,
        refreshToken,
      };
    } catch (error: any) {
      if (error.status) {
        throw error; 
      }
      throw { status: 500, message: "login failed" };
    }
  }
}
