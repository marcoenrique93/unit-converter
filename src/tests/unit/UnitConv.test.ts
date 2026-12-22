import { describe, it, expect } from "vitest";
import {
  buildLengthString,
  buildConversionString,
  convert,
  FEET_UNIT,
  METERS_UNIT,
  roundTo2Decimals,
  buildVolumeString,
  buildMassString,
} from "../../scripts/pages/home/UnitConv";

const LENGTH_RESULT = "5 meters = 16.41 feet | 5 feet = 1.52 meters";

describe("convert", () => {
  it("should correctly convert 5", () => {
    const value = 5;

    const result = convert(value);

    expect(result.meters).toBe(1.52);
    expect(result.feet).toBe(16.41);
    expect(result.liters).toBe(18.94);
    expect(result.gallons).toBe(1.32);
    expect(result.kilos).toBe(2.27);
    expect(result.pounds).toBe(11.02);
  });
});

describe("roundTo2Decimals", () => {
  it("should correctly round 10.2333 to 2 decimals", () => {
    const value = 10.2333;

    expect(roundTo2Decimals(value)).toBe(10.23);
  });
});

describe("buildLengthString", () => {
  it("should correctly build a length string", () => {
    const result = buildLengthString(5, 1.52, 16.41);

    expect(result).toBe(LENGTH_RESULT);
  });
});

describe("buildVolumeString", () => {
  it("should correctly build a volume string", () => {
    const result = buildVolumeString(5, 18.94, 1.32);

    expect(result).toBe(`5 liters = 1.32 gallons | 5 gallons = 18.94 liters`);
  });
});

describe("buildMassString", () => {
  it("should correctly build a mass string", () => {
    const result = buildMassString(5, 2.27, 11.02);

    expect(result).toBe(`5 kilos = 11.02 pounds | 5 pounds = 2.27 kilos`);
  });
});

describe("buildConversionString", () => {
  it("should correctly build value 5 for feet/meters", () => {
    const result = buildConversionString(
      5,
      {
        unit: METERS_UNIT,
        result: 16.41,
      },
      {
        unit: FEET_UNIT,
        result: 1.52,
      },
    );

    expect(result).toBe(LENGTH_RESULT);
  });
});
