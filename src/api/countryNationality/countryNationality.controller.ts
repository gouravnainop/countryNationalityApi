import { Request, Response } from "express";
import { getCountryNationalityData } from "./countryNationality.service";
import { ApiError } from "../../util/ApiError";
import { JSONResponse } from "../../util/ResponseHelper";
import { CountryListItem, CountryToNationalityBody, CountryToNationalityParams, CountryToNationalityQuery, NationalityToCountryBody, NationalityToCountryParams, NationalityToCountryQuery } from "./types";
import { CustomRequest } from "../../types/customDefinition";

/**
 * @param req 
 * @param res 
 * @summary This controller will return all the nationalies and countries.
 * @interface CountryListItem[]
 */

export const getAll = async (req: Request, res: Response) => {
  try {
    const data = getCountryNationalityData();
    return JSONResponse<CountryListItem[]>({
      res,
      data,
      success: true,
      message: "Data found successfully",
      statusCode: 200
    })
  } catch (error) {
    throw error
  }
};


/**
 * @param req 
 * @param res 
 * @summary This controller will return nationality for the specific country
 * @interface CountryToNationalityBody
 * @interface CountryToNationalityQuery
 * @interface CountryToNationalityParams
 * @interface CountryListItem 
 */

export const countryToNationality = async (
  req: CustomRequest<
    CountryToNationalityBody,
    CountryToNationalityQuery,
    CountryToNationalityParams
  >,
  res: Response
) => {
  try {
    const { countryName } = req.query;

    const data = getCountryNationalityData();
    const match = data.find(
      (item) => item.countryName.toLowerCase() === countryName.toLowerCase()
    );

    if (!match) {
      throw new ApiError(
        404,
        "NOT_FOUND",
        `No nationality found for country: '${countryName}'`
      );
    }

    const nationalityOfCountry: CountryListItem = {
      countryName: match.countryName,
      nationality: match.nationality
    }

    return JSONResponse<CountryListItem>({
      res,
      data: nationalityOfCountry,
      success: true,
      message: `Nationality found successfully for country ${countryName}`,
      statusCode: 200
    })

  } catch (error) {
    throw error
  }
};

/**
 * @param req 
 * @param res 
 * @summary This controller will return country for the specific nationality
 * @interface NationalityToCountryBody
 * @interface NationalityToCountryQuery
 * @interface NationalityToCountryParams
 * @interface CountryListItem 
 */

export const nationalityToCountry = async (req: CustomRequest<
  NationalityToCountryBody,
  NationalityToCountryQuery,
  NationalityToCountryParams
>, res: Response) => {
  try {

    const { nationality } = req.query;

    const data = getCountryNationalityData();
    const matches = data.filter((item) =>
      item.nationality
        .split(",")
        .map((n) => n.trim().toLowerCase())
        .includes(nationality.toLowerCase())
    );

    if (matches.length === 0) {
      throw new ApiError(
        404,
        "NOT_FOUND",
        `No country found for nationality: '${nationality}'`
      );
    }

    const countriesOfNationalities: CountryListItem[] = matches.map((m) => ({
      countryName: m.countryName,
      nationality: m.nationality
    }))

    return JSONResponse<CountryListItem[]>({
      data: countriesOfNationalities,
      res,
      statusCode: 200,
      success: true,
      message: `Countries found successfully for nationality ${nationality}`
    })
  } catch (error) {
    throw error
  }
};
