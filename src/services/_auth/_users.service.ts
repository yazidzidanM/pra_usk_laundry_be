import db from "../../config/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { encryptionPassword } from "../../utils/bcrypt";
import { TUsers } from "../../utils/types/type";
import { IUsers } from "../../utils/interfaces/interface";

export default class UsersServices {
  static async createUser({
    nama,
    username,
    password,
    id_outlet,
    role,
  }: TUsers): Promise<IUsers> {
    const encrypt = await encryptionPassword(password);
    const [result] = await db.execute<ResultSetHeader>(
      "INSERT INTO tb_user (nama, username, password, id_outlet, role) VALUES (?,?,?,?,?)",
      [nama, username, encrypt, id_outlet, role]
    );

    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_user WHERE id = ? LIMIT 1",
      [result.insertId]
    );
    return rows[0] as IUsers;
  }

  static async getAllUsers(): Promise<IUsers[] | null> {
    const [rows] = await db.execute<RowDataPacket[]>("SELECT * FROM tb_user");
    if (rows.length === 0) return null;
    return rows as IUsers[];
  }

  static async findUserById(id: number): Promise<IUsers | null> {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_user WHERE id = ? LIMIT 1",
      [id]
    );
    if (rows.length === 0) return null;
    return rows[0] as IUsers;
  }

  static async updateUser(
    id: number,
    { nama, username, password, id_outlet, role }: TUsers
  ): Promise<IUsers> {
    const encrypt = await encryptionPassword(password);
    const [result] = await db.execute<ResultSetHeader>(
      "UPDATE tb_user SET nama = ?, username = ?, password = ?, id_outlet = ?, role = ? WHERE id = ?",
      [nama, username, encrypt, id_outlet, role, id]
    );

    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_user WHERE id = ? LIMIT 1",
      [id]
    );
    return rows[0] as IUsers;
  }

  static async deleteUser(id: number): Promise<boolean> {
    const [result] = await db.execute<ResultSetHeader>(
      "DELETE FROM tb_user WHERE id = ? LIMIT 1",
      [id]
    );
    return result.affectedRows > 0;
  }
}
