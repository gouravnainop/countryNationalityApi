import Joi from "joi";
import { Request, Response, NextFunction } from "express";
import { ApiError } from "../util/ApiError";

const validateQueryRequest = (schema: Joi.Schema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const { error } = schema.validate(req.query, { abortEarly: false });
        if (!error) {
            next();
        } else {
            const apiError = ApiError.fromJoiValidation(error.details);
            console.log("Query validation error", apiError);
            return res.status(400).json({
                success: false,
                statusCode: apiError.statusCode,
                errorCode: apiError.errorCode,
                messages: apiError.details,
                errorData: apiError.errorData,
            });
        }
    };
};

export default validateQueryRequest;
