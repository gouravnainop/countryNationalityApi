import * as Joi from 'joi'
import { CountryToNationalityQuery, NationalityToCountryQuery } from '../api/countryNationality/types';

export const countryToNationalityRequestQuerySchema = Joi.object<CountryToNationalityQuery>({
    countryName: Joi.string().required().messages({
        "any.required": "Country name is required",
        "string.empty": "Country name cannot be empty"
    })
})

export const nationalityToCountryRequestQuerySchema = Joi.object<NationalityToCountryQuery>({
    nationality: Joi.string().required().messages({
        "any.required": "Nationality is required",
        "string.empty": "Nationality cannot be empty"
    })
})