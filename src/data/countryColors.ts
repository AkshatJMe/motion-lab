export const countryColors: Record<string, string> = {
  Russia: "#273477",
  Canada: "#008451",
  "United States": "#B91C12",
  China: "#A51D28",
  Brazil: "#F28C00",
  Australia: "#F02D59",
  India: "#08C765",
  Kazakhstan: "#B51065",
  Argentina: "#079F75",
  Algeria: "#087DB3",
  "Democratic Republic of the Congo": "#F7C41C",
  Greenland: "#08C8DC",
  "Saudi Arabia": "#FA7100",
  Mexico: "#008CB8",
  Indonesia: "#E64C24",
  Sudan: "#633A91",
  Libya: "#31BFC3",
  Iran: "#86104B",
  Mongolia: "#7952C9",
  Peru: "#6200DC",
  Chad: "#63D51E",
  Niger: "#1438C7",
  Angola: "#CE08D9",
  Mali: "#EC078B",
  "South Africa": "#F5A51B",
};

/**
 * Computes relative luminance of a hex color and returns
 * high-contrast text color (#FFFFFF or #111111).
 */
export function getContrastTextColor(hex: string): "#FFFFFF" | "#111111" {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16) / 255;
  const g = parseInt(clean.substring(2, 4), 16) / 255;
  const b = parseInt(clean.substring(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  const luminance =
    0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.38 ? "#111111" : "#FFFFFF";
}
