import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JwtPayload } from "../utils/interfaces/interface";
import { roles, Permissions } from "../utils/RBAC";
import { JWT_SECRET } from "../utils/env";

export const AuthenticationToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies.token;
  if (!token) return next({ status: 401, message: "Unauthorized" });
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    next();
  } catch (err) {
    next({ status: 403, message: "Forbidden" });
  }
};

export const AuthorizationRole = (permission: Permissions) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies.token;
    if (!token) return next({ status: 401, message: "Unauthorized" });
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
      if (!decoded) return next({ status: 401, message: "Unauthorized" });
  
      const currentRole = decoded.role as keyof typeof roles;
      if (!roles[currentRole]) return next({ status: 403, message: "Forbidden" });
  
      if (!(roles[currentRole] as readonly Permissions[]).includes(permission)) {
        return next({ status: 403, message: "Forbidden" });
      }

      next();
      
    } catch (error) {
      next(error)
    }
  };
};
