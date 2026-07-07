import { Request, Response, NextFunction } from "express";
import { ApiError } from "src/util/ApiError";

export type ControllerFunction = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

export type CustomResponse<T> = {
  data: T;
  success: boolean;
  message?: string;
}

export type CustomRequest<T, Query, Params> = Request & {
  body: T;
  query: Query;
  params: Params;
}