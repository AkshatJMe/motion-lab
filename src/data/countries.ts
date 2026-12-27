export interface CountryDatum {
  name: string;
  value: number;
  shortName?: string;
}

export const CHART_TITLE = "COUNTRIES BY VALUE";
export const CHART_UNIT = "";

export const countries: CountryDatum[] = [
  { name: "Russia", value: 6592846 },
  { name: "Canada", value: 3848758 },
  { name: "United States", value: 3809525 },
  { name: "China", value: 3696116 },
  { name: "Brazil", value: 3285890 },
  { name: "Australia", value: 2968401 },
  { name: "India", value: 1269219 },
  { name: "Kazakhstan", value: 1052089 },
  { name: "Argentina", value: 1044325 },
  { name: "Algeria", value: 919595 },
];
