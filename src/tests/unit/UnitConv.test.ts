import { describe, it, expect } from "vitest";
import {
  buildConversionString,
  convert,
  FEET_UNIT,
  METERS_UNIT,
  roundTo2Decimals,
} from "../../scripts/pages/home/UnitConv";

describe("convert", () => {
  it("should correctly convert 5", () => {
    const value = 5;

    const result = convert(value);

    expect(result.feet).toBe(16.41);
    expect(result.meters).toBe(1.52);
    expect(result.gallons).toBe(1.32);
    expect(result.liters).toBe(18.94);
    expect(result.pounds).toBe(11.02);
    expect(result.kilos).toBe(2.27);
  });
});

describe("roundTo2Decimals", () => {
  it("should correctly round 10.2333 to 2 decimals", () => {
    const value = 10.2333;

    expect(roundTo2Decimals(value)).toBe(10.23);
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

    expect(result).toBe("5 meters = 16.41 feet | 5 feet = 1.52 meters");
  });
});
