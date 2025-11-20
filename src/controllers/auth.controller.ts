import AuthServices from "../services/auth.service";
import bcrypt from "bcrypt";
import { Request, Response, NextFunction } from "express";
import { IUser } from "../utils/interfaces/interface";
import { UserValidateSchema } from "../validations/validation";
import {
  createResponse,
  successResponse,
} from "../middlewares/handlers/success.middleware";
import { TLogin, TUser } from "../utils/types/type";
import { generateToken } from "../utils/Auth/jwt";

export default class AuthControllers {
  async Register(req: Request, res: Response, next: NextFunction) {
    const { nama, username, password } =
      req.body as unknown as TUser;
    try {
      const validated = await UserValidateSchema.validate({
        nama,
        username,
        password,
      });
      if (!validated) throw { status: 404, message: "Validation Error" };

      const result = await AuthServices.create({
        nama,
        username,
        password,
      });
      if (!result) throw { status: 400, message: "Bad Request" };

      const token = await generateToken({
        id: result.id,
        nama: result.nama,
        username: result.username,
        role: result.role,
      });
      if (!token) throw { status: 400, message: "Bad Request" };

      const payload = {
        result,
        token: token,
      };

      createResponse(res, payload, `success create account ${result.nama}`);
    } catch (err) {
      next(err);
    }
  }

  async Login(req: Request, res: Response, next: NextFunction) {
    const { username, password } = req.body as unknown as TLogin;

    try {
      const result = await AuthServices.findByUsername(username);
      if (!result) throw { status: 400, message: "cannot find user" };

      const credentialPassword = result.password;

      const valid = await bcrypt.compare(password, credentialPassword);
      if (!valid) throw { status: 400, message: "password not match" };

        const token = await generateToken({
          id: result.id,
          nama: result.nama,
          username: result.username,
          role: result.role,
        });
        if (!token) throw { status: 400, message: "Bad Request" };

        res.cookie("token", token, {
          httpOnly: true,
          secure: true,
          sameSite: "strict",
          maxAge: 1000 * 60 * 60,
        });

        const payload = {
          result,
          token: token,
        };

        return successResponse(
          res,
          payload,
          `success login as ${result.role}`,
          200
        );
      
    } catch (err) {
      next(err);
    }
  }
}
