import dotenv from "dotenv"

dotenv.config();

export const PORT = process.env.PORT;
export const DB_HOST = process.env.DB_HOST as string;
export const DB_USER = process.env.DB_USER as string;
export const DB_PASSWORD = process.env.DB_PASSWORD  as string;
export const DB_NAME = process.env.DB_NAME as string;
export const JWT_SECRET: string = process.env.JWT_SECRET || ""
