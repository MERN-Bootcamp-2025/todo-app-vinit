import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import Container from "typedi";

const router = Router();
const authController = Container.get(AuthController);


router.post("/login",(req,res,next)=>authController.login(req,res,next));

export default router;
