import { ValidationErrorItem } from "joi";

export class ApiError extends Error {
  statusCode: number;
  errorCode: string;
  details?: { field: string; errorCode: string; message: string }[]; // Validation details
  errorData?: any; // Optional parameter that can accept any type

  constructor(statusCode: number, errorCode: string, message: string = "", errorData?: any) {
    // If no third argument (message) is provided, it defaults to an empty string
    super(message || errorCode); // Use message if provided, else use errorCode as message
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.errorData = errorData; // Assign the optional error data
  }

  // Static method to create an ApiError from Joi validation errors
  static fromJoiValidation(details: ValidationErrorItem[]) {
    const validationErrors = details.map(detail => {
      const [errorCode, message] = detail.message.split(": ");
      return {
        field: detail.path.join("."),
        errorCode,
        message: message || detail.message, // Use full message if splitting fails
        errorData: detail?.context?.error?.errorData || undefined, // Include any additional error data from Joi context
      };
    });

    const message = validationErrors.map(err => err.message).join(", "); // Combine all messages into a single string

    const error = new ApiError(400, "BAD_REQUEST", message);
    error.details = validationErrors;
    return error;
  }
}
