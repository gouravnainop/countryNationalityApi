import { Router } from "express";
import * as CountryNationalityController from "../api/countryNationality/countryNationality.controller";
import { catchError } from "../util/HandleError";
import validateQueryRequest from "../middleware/validateQueryReques";
import { countryToNationalityRequestQuerySchema, nationalityToCountryRequestQuerySchema } from "../validation/countryNationality.validation";

const countryNationalityRouter = Router();

countryNationalityRouter.get("/", catchError(CountryNationalityController.getAll));

countryNationalityRouter.get(
  "/country-to-nationality",
  validateQueryRequest(countryToNationalityRequestQuerySchema),
  catchError(CountryNationalityController.countryToNationality)
);

countryNationalityRouter.get(
  "/nationality-to-country",
  validateQueryRequest(nationalityToCountryRequestQuerySchema),
  catchError(CountryNationalityController.nationalityToCountry)
);

export default countryNationalityRouter;
