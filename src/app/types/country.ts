export interface Country {
  name: {
    common: string;
    official: string;
  };
  flags: {
    png?: string;
    svg?: string;
    alt?: string;
  };
  population: number;

  capital?: string[];
  region?: string;
  subregion?: string;

  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol?: string }>;
}