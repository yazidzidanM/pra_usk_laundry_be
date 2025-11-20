import { Response } from "express";

export const successResponse = async (
  res: Response,
  data: any,
  message: any | "response : success",
  status: number = 200
) => {
  return res.status(status).json({
    payload: {
      success: true,
      status: status,
      message: message,
      data: data,
    }
  });
};

export const createResponse = async (
  res: Response,
  data: any,
  message: any | "create : success"
) => {
  return res.status(201).json({
    payload: {
      success: true,
      status: 201,
      message: message,
      data: data,
    },
  });
};
