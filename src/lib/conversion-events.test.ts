import { describe, expect, it } from "vitest";
import { conversionEventFor, parseClick } from "./conversion-events";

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

describe("parseClick", () => {
    it("accepts a call or Superdoc click with a location and path", () => {
        expect(parseClick({ event: "click_call", location: "floating", path: "/services" }))
            .toEqual({ event: "click_call", location: "floating", path: "/services" });
        expect(parseClick({ event: "click_superdoc", location: "page:/book", path: "/book" })).not.toBeNull();
    });

    it("rejects unknown events, odd locations and paths", () => {
        expect(parseClick({ event: "pageview", location: "hero", path: "/" })).toBeNull();
        expect(parseClick({ event: "click_call", location: "<script>", path: "/" })).toBeNull();
        expect(parseClick({ event: "click_call", location: "hero", path: "https://x.y/" })).toBeNull();
        expect(parseClick({ event: "click_call", location: "hero", path: "/" + "a".repeat(200) })).toBeNull();
        expect(parseClick(null)).toBeNull();
    });
});
