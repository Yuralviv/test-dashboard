import countryCatalog from '../../countries.json';

export interface CountryRecord {
  id_continent: string;
  id_country: number;
  countryFull: string;
  countryShort: string;
}

const countriesById = new Map<number, CountryRecord>(
  countryCatalog.countryList.map((country) => [country.id_country, country])
);

export function getCountryById(id: number | null | undefined): CountryRecord | undefined {
  if (id == null) {
    return undefined;
  }

  return countriesById.get(id);
}

export function getCountryName(id: number | null | undefined): string | undefined {
  return getCountryById(id)?.countryFull;
}
