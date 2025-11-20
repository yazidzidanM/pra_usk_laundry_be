import db from "../../config/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { IPaket } from "../../utils/interfaces/interface";
import { TPaket } from "../../utils/types/type";

export default class PaketServices {
  static async createPacket({
    id_outlet,
    jenis,
    nama_paket,
    harga,
  }: TPaket): Promise<IPaket> {
    const [result] = await db.execute<ResultSetHeader>(
      "INSERT INTO tb_paket (id_outlet, jenis, nama_paket, harga) VALUES (?,?,?,?)",
      [id_outlet, jenis, nama_paket, harga]
    );

    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_paket WHERE id = ? LIMIT 1",
      [result.insertId]
    );
    return rows[0] as IPaket;
  }

  static async getAllPacket(): Promise<IPaket[] | null> {
    const [rows] = await db.execute<RowDataPacket[]>("SELECT * FROM tb_paket");
    if (rows.length === 0) return null;

    return rows as IPaket[];
  }

  static async updatePacket(
    id: number,
    { id_outlet, jenis, nama_paket, harga }: TPaket
  ): Promise<IPaket> {
    const [result] = await db.execute<ResultSetHeader>(
      "UPDATE tb_paket SET id_outlet = ?, jenis = ?, nama_paket = ?, harga = ? WHERE id = ?",
      [id_outlet, jenis, nama_paket, harga, id]
    );

    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_paket WHERE id = ? LIMIT 1",
      [id]
    );

    return rows[0] as IPaket;
  }

  static async deletePacket(id: number): Promise<boolean> {
    const [result] = await db.execute<ResultSetHeader>(
      "DELETE FROM tb_paket WHERE id = ? LIMIT 1",
      [id]
    );
    return result.affectedRows > 0;
  }
}
