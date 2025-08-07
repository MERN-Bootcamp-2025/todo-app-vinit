import express, { Application } from "express";
import authRoutes from './routes/auth.routes';
import inviteRoutes from './routes/invite.routes';
import userRoutes from './routes/user.routes';
import { errorHandler } from "../src/middleware/errorHandler.middlewae";
import dotenv from 'dotenv';
import todoRoutes from '../src/routes/todo.routes'




dotenv.config();

export class App {
  public app: Application;
  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHanding();
  }
  private initializeMiddlewares(): void {
    this.app.use(express.json()); 
  }
  private initializeRoutes(): void {
   this.app.use('/api',authRoutes);
   this.app.use('/api', inviteRoutes);
   this.app.use('/api', userRoutes);
   this .app.use('/api/todo',todoRoutes)
  }
  private initializeErrorHanding(): void {
    this.app.use(errorHandler);
  }
  public getApp(): Application {
    return this.app;
  }
  public listen(port: number): void {
    this.app.listen(port, () => {
      console.log(`Server is running on port: ${port}`);
    });
  }
}