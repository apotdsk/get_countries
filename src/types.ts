export type TCountry = {
  capital: string[];
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  name: {
    common: string;
    official: string;
  };
  population: number;
  region: string;
};
