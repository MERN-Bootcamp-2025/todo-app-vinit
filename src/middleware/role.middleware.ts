


import { Request, Response, NextFunction } from "express";
import { RequestWithUser } from "./auth.middleware";


export const requireAdmin = (req: Request, res: Response, next: NextFunction): Response | void => {
  const user = (req as RequestWithUser).user;

  if (!user || user.role !== "admin") {
    return res.status(403).json({
      message: "Only admin users are allowed to perform this action.",
    });
  }

  next();
};
