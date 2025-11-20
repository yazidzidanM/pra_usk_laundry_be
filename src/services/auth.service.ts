import db from "../config/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { IUser } from "../utils/interfaces/interface";
import { encryptionPassword } from "../utils/bcrypt";
import { TLogin, TUser } from "../utils/types/type";

export default class AuthServices {
  static async create({
    nama,
    username,
    password,
  }: TUser): Promise<IUser> {
    const encrypt = await encryptionPassword(password);
    const id_outlet = null
    const role = "user"
    const [result] = await db.execute<ResultSetHeader>(
      "INSERT INTO tb_user (nama, username, password, id_outlet, role) VALUES (?,?,?,?,?)",
      [nama, username, encrypt, id_outlet, role]
    );

    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_user WHERE id = ? LIMIT 1",
      [result.insertId]
    );
    return rows[0] as IUser;
  }

  static async findByUsername(username: string): Promise<IUser | null> {
    const [rows] = await db.execute<RowDataPacket[]>(
      "SELECT * FROM tb_user WHERE username = ? LIMIT 1",
      [username]
    );
    if (rows.length === 0) return null;
    return rows[0] as IUser;
  }
}
