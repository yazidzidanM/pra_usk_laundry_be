import mysql from "mysql2/promise";
import { DB_HOST, DB_NAME, DB_PASSWORD, DB_USER } from "../utils/env";

const db = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  connectTimeout: 60000,
});

db.getConnection()
  .then((connect) => {
    console.log("db : success");
    connect.release();
  })
  .catch((err) => console.error(err));

export default db;
