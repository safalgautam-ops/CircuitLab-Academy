import { describe, expect, it } from "vitest";
import { dFlipFlop, pulseTrain, risingEdges, shiftRegister, type Level } from "@/domain/electronics/digital-timing";

const bits = (s: string) => s.split("").map((c) => Number(c) as Level);

describe("risingEdges", () => {
  it("finds 0 to 1 transitions only", () => {
    expect(risingEdges(bits("0011001100"))).toEqual([2, 6]);
    expect(risingEdges(bits("1100"))).toEqual([]);
  });
});

describe("dFlipFlop", () => {
  it("samples D only at rising edges and ignores changes in between", () => {
    const clk = bits("0011001100110011");
    const d = bits("1111000100001111"); // glitch at t = 7 between edges
    expect(dFlipFlop(clk, d, 0).join("")).toBe("0011110000000011");
  });

  it("rejects mismatched lengths", () => {
    expect(() => dFlipFlop(bits("01"), bits("1"), 0)).toThrow();
  });
});

describe("shiftRegister", () => {
  it("shifts each new bit into stage 0", () => {
    expect(shiftRegister(bits("1011"), 4).map((s) => s.join(""))).toEqual(["1000", "0100", "1010", "1101"]);
  });
});

describe("pulseTrain", () => {
  it("builds a 25 % duty cycle wave", () => {
    const wave = pulseTrain(2, 4, 1, 1);
    expect(wave.join("")).toBe("01000100");
    expect(wave.filter((v) => v === 1).length / wave.length).toBe(0.25);
  });
});
