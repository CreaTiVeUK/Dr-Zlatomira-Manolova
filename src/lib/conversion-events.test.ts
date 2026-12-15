import { describe, expect, it } from "vitest";
import { conversionEventFor } from "./conversion-events";

describe("conversionEventFor", () => {
    it("tracks calls to the practice", () => {
        expect(conversionEventFor("tel:+359885557110")).toBe("click_call");
    });

    it("never counts the 112 emergency link as a conversion", () => {
        expect(conversionEventFor("tel:112")).toBeNull();
    });

    it("tracks Superdoc links", () => {
        expect(conversionEventFor("https://superdoc.bg/lekar/zlatomira-manolova")).toBe("click_superdoc");
        expect(conversionEventFor("https://www.superdoc.bg/")).toBe("click_superdoc");
    });

    it("ignores look-alike hosts and other links", () => {
        expect(conversionEventFor("https://superdoc.bg.evil.example/")).toBeNull();
        expect(conversionEventFor("/book")).toBeNull();
        expect(conversionEventFor("mailto:a@b.c")).toBeNull();
    });
});
