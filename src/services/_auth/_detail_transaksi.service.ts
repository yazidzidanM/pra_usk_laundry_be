import { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../../config/db";
import { IDetail_transaksi } from "../../utils/interfaces/interface";
import { TDetail_transaksi } from "../../utils/types/type";

export default class Detail_TransaksiServices {
  static async createDetail_Transaksi({
    id_transaksi,
    id_paket,
    qty,
    keterangan,
  }: TDetail_transaksi): Promise<IDetail_transaksi> {
    const insertDetailQuery = `
INSERT INTO tb_detail_transaksi (
    id_transaksi,
    id_paket,
    qty,
    keterangan
) VALUES (?, ?, ?, ?)
`;

    const [result] = await db.query<ResultSetHeader>(insertDetailQuery, [
      id_transaksi,
      id_paket,
      qty,
      keterangan,
    ]);
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_detail_transaksi WHERE id = ?",
      [result.insertId]
    );
    return rows[0] as IDetail_transaksi;
  }

  static async getDetailByIdTransaksi(
    id_transaksi: number
  ): Promise<IDetail_transaksi> {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_detail_transaksi WHERE id_transaksi = ?",
      [id_transaksi]
    );
    return rows[0] as IDetail_transaksi;
  }
}
