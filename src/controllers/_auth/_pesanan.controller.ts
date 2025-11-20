import { NextFunction, Request, Response } from "express";
import { TPesanan } from "../../utils/types/type";
import { PesananValidateSchema } from "../../validations/validation";
import PesananServices from "../../services/_auth/_pesanan.service";
import MemberServices from "../../services/_auth/_member.service";
import TransaksiServices from "../../services/_auth/_transaksi.service";
import { generateInvoice, getToday } from "../../utils/invoice/generate";
import Detail_TransaksiServices from "../../services/_auth/_detail_transaksi.service";
import {
  createResponse,
  successResponse,
} from "../../middlewares/handlers/success.middleware";

export default class PesananControllers {

  async _Create(req: Request, res: Response, next: NextFunction) {
    const {
      id_user,
      nama,
      jenis_kelamin,
      alamat,
      tlp,
      id_outlet,
      id_paket,
      jenis,
      nama_paket,
      harga,
      qty,
      harga_total,
      keterangan,
    } = req.body as unknown as TPesanan;
    try {

      const validatedPesanan = await PesananValidateSchema.validate({
        id_user,
        nama,
        jenis_kelamin,
        alamat,
        tlp,
        id_outlet,
        id_paket,
        jenis,
        nama_paket,
        harga,
        qty,
        harga_total,
        keterangan,
      });
      if (!validatedPesanan) throw { status: 404, message: "validation failed" };

      const status_pesanan = "waiting";

      const resultPesanan = await PesananServices.createPesanan({
        id_user,
        nama,
        jenis_kelamin,
        alamat,
        tlp,
        id_outlet,
        id_paket,
        jenis,
        nama_paket,
        harga,
        qty,
        harga_total,
        status: status_pesanan,
        keterangan,
      });
      if (!resultPesanan)
        throw { status: 400, message: "Bad Request at pesanan" };

      console.log("otw member")

      const id_pesanan = resultPesanan.insertId;

      const resultMember = await MemberServices.createMember(
        nama,
        alamat,
        jenis_kelamin,
        tlp,
      );
      if (!resultMember) throw { status: 400, message: "Bad Request at member" };

      console.log("done member", resultMember.member)

      const member_id = resultMember.insertId;

      const Invoice = generateInvoice(
        id_outlet,
        id_pesanan,
        jenis,
        id_paket,
        id_user
      );

      const today = getToday()
      console.log(today)
      const outlet = resultPesanan.pesanan.id_outlet
      const user = resultPesanan.pesanan.id_user
      console.log("otw transaksi")
      const resultTransaksi = await TransaksiServices.createTransaksi({
        id_outlet: outlet,
        id_user: user,
        kode_invoice: Invoice,
        id_member: member_id,
        tgl: today,
        batas_waktu: null,
        tgl_bayar: null,
        biaya_tambahan: 0,
        diskon: 0,
        pajak: 0,
        status: "baru",
        dibayar: "belum_dibayar",
        id_pesanan,
      });

      if(!resultTransaksi) throw {status: 404, message: "trx error"}
      console.log("done transaksi", resultTransaksi.transaksi)

      const resultDetail_Transaksi = await Detail_TransaksiServices.createDetail_Transaksi({
        id_paket: resultPesanan.pesanan.id_paket,
        id_transaksi: resultTransaksi.insertId,
        qty: resultPesanan.pesanan.qty,
        keterangan: resultPesanan.pesanan.keterangan,
      })
      if(!resultDetail_Transaksi) throw {status: 400, message: "detail trx error"}

      const datas = {
        pesanan: resultPesanan,
        member: resultMember,
        transaksi: resultTransaksi,
        detail_transaksi: resultDetail_Transaksi
      } as const
      createResponse(res, datas, "success create pesanan")
    } catch (err) {
      next(err);
    }
  }

  async _UpdateStatus(req: Request, res: Response, next:NextFunction){
    const id = Number(req.params.id)
    const {status} = req.body
    try{
      const updated = await PesananServices.updateStatusPesanan(
        status,
        id
      )
      if(!updated) throw {status: 404, message: "update failed"}
      successResponse(res, updated, "success edit status")
    }catch(err){
      next(err)
    }
  }
  
  async _getByStatus(req: Request, res: Response, next: NextFunction){
    try {
      const datas = await PesananServices.getPesananByStatus()
      if(!datas) throw {status: 400, message: "update failed"}      

      successResponse(res, datas, "success request data")
    } catch (err) {
      next(err)
    }
  }
}
