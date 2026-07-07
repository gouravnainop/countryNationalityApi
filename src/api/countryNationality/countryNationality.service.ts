import path from "path";
import fs from "fs";
import { CountryListItem } from "./types";


const dataFilePath = path.join(__dirname, "../../../country-nationality.json");

let _data: CountryListItem[] | null = null;

export const getCountryNationalityData = (): CountryListItem[] => {
  if (!_data) {
    const raw = fs.readFileSync(dataFilePath, "utf-8");
    _data = JSON.parse(raw);
  }
  return _data;
};
