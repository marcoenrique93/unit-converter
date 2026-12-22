type Results = {
  [FEET_UNIT]: number;
  [METERS_UNIT]: number;
  [GALLONS_UNIT]: number;
  [LITERS_UNIT]: number;
  [POUNDS_UNIT]: number;
  [KILOS_UNIT]: number;
};

type StringOptions = {
  unit: string;
  result: number;
};

const CONVERSIONS = {
  meterToFeet: 3.281,
  literToGallons: 0.264,
  kiloToPounds: 2.204,
} as const;

const METERS_UNIT = "meters";
const FEET_UNIT = "feet";
const LITERS_UNIT = "liters";
const GALLONS_UNIT = "gallons";
const KILOS_UNIT = "kilos";
const POUNDS_UNIT = "pounds";
function convert(value: number): Results {
  return {
    feet: roundTo2Decimals(value * CONVERSIONS.meterToFeet),
    meters: roundTo2Decimals(value * (1 / CONVERSIONS.meterToFeet)),
    gallons: roundTo2Decimals(value * CONVERSIONS.literToGallons),
    liters: roundTo2Decimals(value * (1 / CONVERSIONS.literToGallons)),
    pounds: roundTo2Decimals(value * CONVERSIONS.kiloToPounds),
    kilos: roundTo2Decimals(value * (1 / CONVERSIONS.kiloToPounds)),
  };
}

function roundTo2Decimals(number: number): number {
  return Math.round(number * 100) / 100;
}

function buildConversionString(
  value: number,
  primary: StringOptions,
  secondary: StringOptions,
): string {
  return `${value} ${primary.unit} = ${primary.result} ${secondary.unit} | ${value} ${secondary.unit} = ${secondary.result} ${primary.unit}`;
}

export {
  METERS_UNIT,
  FEET_UNIT,
  convert,
  roundTo2Decimals,
  buildConversionString,
};
