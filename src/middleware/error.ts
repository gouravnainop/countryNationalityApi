import { Request, Response, NextFunction } from "express";
import { ApiError } from "../util/ApiError";

export const errorHandler = async (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const apiError = error instanceof ApiError
    ? error
    : await handleUnexpectedError(error, req);

  const { statusCode, message, errorCode, details, errorData } = apiError;

  // Log the error
  console.log("Error ================++++++++++++=================>", {
    statusCode,
    path: req.path,
    method: req.method,
    error: error.stack,
    details: details || undefined
  })

  const errorResponse = {
    success: false,
    error: {
      code: errorCode,
      message,
      details: details || undefined,
      errorData: errorData || undefined
    },
  };

  res.status(statusCode).json(errorResponse);
};

async function handleUnexpectedError(error: Error, req: Request): Promise<ApiError> {
  const errorReportData = {
    route: req.originalUrl,
    method: req.method,
    errorMessage: error.message,
    errorStack: error.stack,
  };

  console.log('Error =====================++++++++++=====================>', errorReportData)
  return new ApiError(500, "INTERNAL_SERVER_ERROR", "Internal server error");
}
