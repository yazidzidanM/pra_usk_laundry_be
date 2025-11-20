import UsersServices from "../../services/_auth/_users.service";
import { Request, Response, NextFunction } from "express";
import {
  createResponse,
  successResponse,
} from "../../middlewares/handlers/success.middleware";
import { TUsers } from "../../utils/types/type";
import { UserValidateSchema } from "../../validations/validation";

export default class UsersControllers {
  async _Create(req: Request, res: Response, next: NextFunction) {
    const { nama, username, password, id_outlet, role } =
      req.body as unknown as TUsers;

    try {
      const validate = await UserValidateSchema.validate({
        nama,
        username,
        password,
        id_outlet,
        role,
      });
      if (!validate) throw { status: 404, message: "Validation Error" };

      const result = await UsersServices.createUser({
        nama,
        username,
        password,
        id_outlet,
        role,
      });
      if (!result) throw { status: 400, message: "Bad Request" };
      createResponse(res, result, "success create user");
    } catch (err) {
      next(err);
    }
  }

  async _GetAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await UsersServices.getAllUsers();
      if (!result) throw { status: 400, message: "Bad Request" };
      successResponse(res, result, "success get all user");
    } catch (err) {
      next(err);
    }
  }

  async _GetById(req: Request, res: Response, next: NextFunction) {
    const id = Number(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "invalid id" };
    try {
      const result = await UsersServices.findUserById(id);
      if (!result) throw { status: 400, message: "Bad Request" };
      successResponse(res, result, "success get user by id");
    } catch (err) {
      next(err);
    }
  }

  async _Update(req: Request, res: Response, next: NextFunction) {
    const id = Number(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "invalid id" };
    const { nama, username, password, id_outlet, role } =
      req.body as unknown as TUsers;
    try {
      const validate = await UserValidateSchema.validate({
        nama,
        username,
        password,
        id_outlet,
        role,
      });
      if (!validate) throw { status: 404, message: "Validation Error" };

      const result = await UsersServices.updateUser(id, {
        nama,
        username,
        password,
        id_outlet,
        role,
      });
      if (!result) throw { status: 400, message: "Bad Request" };
      successResponse(res, result, "success update user");
    } catch (err) {
      next(err);
    }
  }

  async _Delete(req: Request, res: Response, next: NextFunction) {
    const id = Number(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "invalid id" };
    try {
      const result = await UsersServices.deleteUser(id);
      if (!result) throw { status: 400, message: "Bad Request" };
      successResponse(res, result, "success delete user", 204);
    } catch (err) {
      next(err);
    }
  }
}
