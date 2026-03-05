import api from "./axios";
import type { Country } from "../../types";

const FIELDS =
  "name,flags,population,capital,region,subregion,languages,currencies";

export async function getAllCountries(): Promise<Country[]> {
  const { data } = await api.get<Country[]>(`/all?fields=${FIELDS}`);
  return data;
}

export async function getCountryByNameFullText(
  name: string
): Promise<Country | null> {
  try {
    const { data } = await api.get<Country[]>(
      `/name/${encodeURIComponent(name)}?fullText=true&fields=${FIELDS}`
    );
    return data?.[0] ?? null;
  } catch {
    return null;
  }
}