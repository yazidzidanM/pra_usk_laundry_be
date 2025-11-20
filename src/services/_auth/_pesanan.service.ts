import { ResultSetHeader, RowDataPacket } from "mysql2";
import { TPesanan } from "../../utils/types/type";
import db from "../../config/db";
import { IPesanan } from "../../utils/interfaces/interface";

export default class PesananServices {
  static async createPesanan({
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
  status,
  keterangan,
}: TPesanan): Promise<{ insertId: number; pesanan: IPesanan }> {
  
  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO tb_pesanan 
    (id_user, nama, jenis_kelamin, alamat, tlp, id_outlet, id_paket, jenis, nama_paket, harga, qty, harga_total, status ,keterangan)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [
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
      status,
      keterangan,
    ]
  );

  const [rows] = await db.execute<RowDataPacket[]>(
    "SELECT * FROM tb_pesanan WHERE id = ? LIMIT 1",
    [result.insertId]
  );

  return {
    insertId: result.insertId,
    pesanan: rows[0] as IPesanan,
  };
}


  static async updateStatusPesanan(
    status: string,
    id: number
  ): Promise<IPesanan>{
    await db.execute<ResultSetHeader>("UPDATE tb_pesanan SET status = ? WHERE id = ?",[status, id])

    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_pesanan WHERE id = ? LIMIT 1",
      [id]
    );
    return rows[0] as IPesanan;
  }

  static async getPesananByStatus(): Promise<IPesanan[]>{
    const status = "waiting"
    const [rows] = await db.execute<RowDataPacket[]>("SELECT * FROM tb_pesanan WHERE status = ?",[status])
    return rows as IPesanan[];
  }
}
