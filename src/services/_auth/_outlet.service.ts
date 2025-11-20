import db from "../../config/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { IOutlet } from "../../utils/interfaces/interface";
import { TOutlet } from "../../utils/types/type";

export default class OutletServices {
  static async createOutlet({gambar, kota, nama, alamat, tlp }: TOutlet): Promise<IOutlet> {
    const [result] = await db.execute<ResultSetHeader>(
      "INSERT INTO tb_outlet (gambar, kota, nama, alamat, tlp) VALUES (?,?,?,?,?)",
      [gambar, kota, nama, alamat, tlp]
    );

    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_outlet WHERE id = ? LIMIT 1",
      [result.insertId]
    );
    return rows[0] as IOutlet;
  }

  static async getAllOutlet(): Promise<IOutlet[] | null> {
    const [rows] = await db.execute<RowDataPacket[]>("SELECT * FROM tb_outlet");
    if (rows.length === 0) return null;

    return rows as IOutlet[];
  }

  static async updateOutlet(
    id: number,
    { gambar, kota, nama, alamat, tlp }: TOutlet
  ): Promise<IOutlet> {
    const [result] = await db.execute<ResultSetHeader>(
      "UPDATE tb_outlet SET nama = ?, alamat = ?, tlp = ? WHERE id = ?",
      [gambar, kota, nama, alamat, tlp, id]
    );
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_outlet WHERE id = ? LIMIT 1",
      [id]
    );
    return rows[0] as IOutlet;
  }

  static async deleteOutlet(id: number): Promise<boolean> {
    const [result] = await db.execute<ResultSetHeader>(
      "DELETE FROM tb_outlet WHERE id = ? LIMIT 1",
      [id]
    );
    return result.affectedRows > 0;
  }
}
