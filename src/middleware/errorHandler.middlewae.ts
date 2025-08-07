import { Request, Response ,NextFunction } from "express";

export function errorHandler(
    err:any,
    _req:Request,
    res:Response,
    _next:NextFunction
){
    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        success:false,
        message:err.message || 'server error',
        details: err.details || null
    })
}