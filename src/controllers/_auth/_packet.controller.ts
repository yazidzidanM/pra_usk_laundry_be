import PaketServices from "../../services/_auth/_packet.service";
import { Request, Response, NextFunction } from "express";
import { IPaket } from "../../utils/interfaces/interface";
import { createResponse, successResponse } from "../../middlewares/handlers/success.middleware";
import { PaketValidateSchema } from "../../validations/validation";

export default class PaketControllers {
  async _Create(req: Request, res: Response, next: NextFunction) {
    const { id_outlet, jenis, nama_paket, harga } = req.body as unknown as IPaket;
    try {
      const validated = await PaketValidateSchema.validate({
        id_outlet, 
        jenis,
        nama_paket,
        harga,
      })
      if(!validated) throw { status: 404, message: "Validation Error" };
      
      const result = await PaketServices.createPacket({ id_outlet, jenis, nama_paket, harga });
      if (!result) throw { status: 400, message: "Bad Request" };

      createResponse(res, result, "success create paket");
    } catch (err) {
      next(err);
    }
  }

  async _GetAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await PaketServices.getAllPacket();
      if (!result) throw { status: 400, message: "Bad Request" };

      successResponse(res, result, "success get all paket");
    } catch (err) {
      next(err);
    }
  }

  async _Update(req: Request, res: Response, next: NextFunction) {
    const id = Number(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "invalid id" };
    const { id_outlet, jenis, nama_paket, harga } = req.body as unknown as IPaket;
    try {
      const validated = await PaketValidateSchema.validate({
        id_outlet, 
        jenis,
        nama_paket,
        harga,
      })
      if(!validated) throw { status: 404, message: "Validation Error" };
      
      const result = await PaketServices.updatePacket(id, { id_outlet, jenis, nama_paket, harga });
      if (!result) throw { status: 400, message: "Bad Request" };

      createResponse(res, result, "success update paket");
    } catch (err) {
      next(err);
    }
  }

  async _Delete(req: Request, res: Response, next: NextFunction) {
    const id = Number(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "invalid id" };
    try {
      const result = await PaketServices.deletePacket(id);
      if (!result) throw { status: 400, message: "Bad Request" };

      successResponse(res, null, "success delete paket", 200);
    } catch (err) {
      next(err);
    }
  }
}