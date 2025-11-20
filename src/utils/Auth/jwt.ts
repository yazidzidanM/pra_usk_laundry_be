import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()

export const generateToken = async (payload: object): Promise<string> => {
  const token = jwt.sign(payload, process.env.JWT_SECRET!, {expiresIn: "1d"});
  return token;
}