export default function UnitConv(root: HTMLElement): void {
  const { displayResults } = useResultsDisplay(root);

  const form = root.querySelector<HTMLFormElement>("[data-form]")!;

  form.addEventListener("submit", handleSubmit);

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();

    const value = Number(new FormData(form).get("value"));

    const conversionResults = convert(value);

    displayResults(value, conversionResults);
  }
}

type Results = {
  [METERS_UNIT]: number;
  [FEET_UNIT]: number;
  [LITERS_UNIT]: number;
  [GALLONS_UNIT]: number;
  [KILOS_UNIT]: number;
  [POUNDS_UNIT]: number;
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

function useResultsDisplay(root: HTMLElement): {
  displayResults: (value: number, conversionResults: Results) => void;
} {
  const lengthEl = root.querySelector("[data-length]")!;
  const volumeEl = root.querySelector("[data-volume]")!;
  const massEl = root.querySelector("[data-mass]")!;

  function displayResults(value: number, conversionResults: Results) {
    const lengthStr = buildLengthString(
      value,
      conversionResults[METERS_UNIT],
      conversionResults[FEET_UNIT],
    );

    const volumeStr = buildVolumeString(
      value,
      conversionResults[LITERS_UNIT],
      conversionResults[GALLONS_UNIT],
    );

    const massStr = buildMassString(
      value,
      conversionResults[KILOS_UNIT],
      conversionResults[POUNDS_UNIT],
    );

    lengthEl.textContent = lengthStr;
    volumeEl.textContent = volumeStr;
    massEl.textContent = massStr;
  }

  return { displayResults };
}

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

function buildLengthString(
  value: number,
  meters: number,
  feet: number,
): string {
  return buildConversionString(
    value,
    {
      unit: METERS_UNIT,
      result: feet,
    },
    {
      unit: FEET_UNIT,
      result: meters,
    },
  );
}

function buildVolumeString(
  value: number,
  liters: number,
  gallons: number,
): string {
  return buildConversionString(
    value,
    {
      unit: LITERS_UNIT,
      result: gallons,
    },
    {
      unit: GALLONS_UNIT,
      result: liters,
    },
  );
}

function buildMassString(value: number, kilos: number, pounds: number): string {
  return buildConversionString(
    value,
    {
      unit: KILOS_UNIT,
      result: pounds,
    },
    {
      unit: POUNDS_UNIT,
      result: kilos,
    },
  );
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
  buildLengthString,
  buildVolumeString,
  buildMassString,
  buildConversionString,
};
