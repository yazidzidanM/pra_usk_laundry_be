import db from "../../config/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { TTransaksi } from "../../utils/types/type";
import { ITransaksi } from "../../utils/interfaces/interface";

export default class TransaksiServices {
  static async createTransaksi({
  id_outlet,
  id_user,
  kode_invoice,
  id_member,
  tgl,
  batas_waktu,
  tgl_bayar,
  biaya_tambahan,
  diskon,
  pajak,
  status,
  dibayar,
  id_pesanan,
}: TTransaksi): Promise<{insertId: number; transaksi: ITransaksi}> {

  const query = `
    INSERT INTO tb_transaksi (
      id_outlet,
      id_user,
      id_member,
      kode_invoice,
      tgl,
      batas_waktu,
      tgl_bayar,
      biaya_tambahan,
      diskon,
      pajak,
      status,
      dibayar,
      id_pesanan
    ) VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    id_outlet,
    id_user,
    id_member,
    kode_invoice,
    tgl,
    batas_waktu,
    tgl_bayar,
    biaya_tambahan,
    diskon,
    pajak,
    status,
    dibayar,
    id_pesanan,
  ];

  const [result] = await db.execute<ResultSetHeader>(query, values);
  const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_transaksi WHERE id = ? LIMIT 1",
      [result.insertId]
    );

    return {
    insertId: result.insertId,
    transaksi: rows[0] as ITransaksi,
  };
}

  static async updateTransaksi(
    status: string,
    dibayar: string,
    id: number
  ): Promise<ITransaksi> {
    const [result] = await db.execute<ResultSetHeader>(
      "INSERT INTO tb_transaksi SET status = ?, dibayar = ? WHERE id = ?",
      [status, dibayar, id]
    );

    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_transaksi WHERE id = ? LIMIT 1",
      [result.insertId]
    );
    return rows[0] as ITransaksi;
  }

  static async getAllTransaksi(): Promise<ITransaksi[] | null> {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_transaksi"
    );
    if (rows.length === 0) return null;
    return rows as ITransaksi[];
  }

  static async getTransaksiById(id: number): Promise<ITransaksi | null> {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_transaksi WHERE id = ? LIMIT 1",
      [id]
    );
    if (rows.length === 0) return null;
    return rows[0] as ITransaksi;
  }
}
