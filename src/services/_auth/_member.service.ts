import { ResultSetHeader, RowDataPacket } from "mysql2";
import { IMember } from "../../utils/interfaces/interface";
import { TMember } from "../../utils/types/type";
import db from "../../config/db";

export default class MemberServices {
  static async createMember(
    nama: string,
    alamat: string,
    jenis_kelamin: string,
    tlp: string,
  ): Promise<{insertId: number; member: IMember}> {
    const query = `
INSERT INTO tb_member (
    nama,
    alamat,
    jenis_kelamin,
    tlp
) VALUES (?,?,?,?)
`;

    const values = [nama, alamat, jenis_kelamin, tlp];

    const [result] = await db.execute<ResultSetHeader>(query, values);
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_member WHERE id = ? LIMIT 1",
      [result.insertId]
    );
    return {
        insertId: result.insertId,
        member: rows[0] as IMember,
      };
  }
}
