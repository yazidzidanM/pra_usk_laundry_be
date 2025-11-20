import { Request, Response, NextFunction } from "express";
import { IOutlet } from "../../utils/interfaces/interface";
import { OutletValidateSchema } from "../../validations/validation";
import outletServices from "../../services/_auth/_outlet.service";
import { successResponse, createResponse } from "../../middlewares/handlers/success.middleware";
import { TOutlet } from "../../utils/types/type";

export default class OutletControllers {
  async _Create(req: Request, res: Response, next: NextFunction) {
    const {gambar, kota, nama, alamat, tlp } = req.body as unknown as TOutlet;
    try {
      const validated = await OutletValidateSchema.validate({
        kota,
        nama,
        alamat,
        tlp,
      });
      if (!validated) throw { status: 404, message: "Validation Error" };

      const result = await outletServices.createOutlet({
        gambar,
        kota,
        nama,
        alamat,
        tlp,
      });
      if (!result) throw { status: 400, message: "Bad Request" };

      createResponse(res, result, "success create outlet");
    } catch (err) {
      next(err);
    }
  }

  async _GetAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await outletServices.getAllOutlet();
      if (!result) throw { status: 400, message: "Bad Request" };

      successResponse(res, result, "success get all outlet");
    } catch (err) {
      next(err);
    }
  }

  async _Update(req: Request, res: Response, next: NextFunction) {
    const id = Number(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "invalid id" };
    const {gambar, kota, nama, alamat, tlp } = req.body as unknown as TOutlet;

    try {
      const validated = await OutletValidateSchema.validate({
        kota,
        nama,
        alamat,
        tlp,
      });
      if (!validated) throw { status: 404, message: "Validation Error" };
      console.log("UPDATE OUTLET CALLED:", id, req.body);
      
      const result = await outletServices.updateOutlet(
        id, {
        gambar,
        kota,
        nama,
        alamat,
        tlp,
      });
      if (!result) throw { status: 400, message: "Error Update" };

      successResponse(res, result, "success update outlet");
    } catch (err) {
      next(err);
    }
  }

  async _Delete(req: Request, res: Response, next: NextFunction){
    const id = Number(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "invalid id" };
    try {
      const result = await outletServices.deleteOutlet(id);
      if (!result) throw { status: 400, message: "Bad Request" };

      successResponse(res, null, "success delete outlet", 200);
    } catch (err) {
      next(err);
    }
  }
}
