import { describe, expect, it } from "vitest";
import { csvEscape } from "./csv";

describe("csvEscape", () => {
    it("neutralises cells Excel would run as formulas", () => {
        expect(csvEscape('=HYPERLINK("http://evil.example","x")')).toBe(`"'=HYPERLINK(""http://evil.example"",""x"")"`);
        expect(csvEscape("@SUM(A1)")).toBe("'@SUM(A1)");
        expect(csvEscape("+359885557110")).toBe("'+359885557110");
    });
    it("leaves ordinary values alone and quotes commas", () => {
        expect(csvEscape("Мария Иванова")).toBe("Мария Иванова");
        expect(csvEscape("a, b")).toBe('"a, b"');
        expect(csvEscape(null)).toBe("");
    });
});
