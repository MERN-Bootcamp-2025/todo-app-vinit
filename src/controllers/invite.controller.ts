import { Request ,Response ,NextFunction } from "express";
import { Inject , Service } from "typedi";
import InviteService from "../services/invite.service"
import {InviteUserDto} from "../common/dto/inviteUserDto"

@Service()
export class InviteController{
    constructor(@Inject() private inviteService: InviteService){}

    async inviteUser(req:Request , res:Response, next:NextFunction){
   
        try{

            const dto : InviteUserDto = req.body;

            const inviter =(req as any).user;

            const result = await this.inviteService.inviteUser(inviter ,dto);
            res.status(201).json(result);
        }catch(error){
            next(error);
        }
    }
}