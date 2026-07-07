import { Response } from "express";
import { CustomResponse } from "../types/customDefinition";
import { ApiError } from "./ApiError";

interface ResponseHelperProps<T> {
    res: Response,
    data: T,
    success: boolean,
    statusCode: number
    message?: string,
}

export const JSONResponse = <T>({
    res,
    data,
    success,
    message,
    statusCode
}: ResponseHelperProps<T>) => {
    const customResponse: CustomResponse<T> = {
        success,
        data,

        message
    }
    return res.status(statusCode).json(customResponse)
}