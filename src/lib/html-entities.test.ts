import { describe, expect, it } from "vitest";
import { decodeHtmlEntities } from "./html-entities";

describe("decodeHtmlEntities", () => {
    it("decodes the heart that rendered as a literal &lt;3", () => {
        expect(decodeHtmlEntities("Благодарим! &lt;3")).toBe("Благодарим! <3");
    });

    it("decodes numeric and hex references", () => {
        expect(decodeHtmlEntities("&#60;3 &#x3C;3 &#39;ok&#39;")).toBe("<3 <3 'ok'");
    });

    it("decodes exactly once (no double-decoding)", () => {
        expect(decodeHtmlEntities("&amp;lt;3")).toBe("&lt;3");
    });

    it("leaves unknown or invalid references and plain text alone", () => {
        expect(decodeHtmlEntities("&bogus; &#0; &#xD800; a & b")).toBe("&bogus; &#0; &#xD800; a & b");
        expect(decodeHtmlEntities("Прекрасно отношение")).toBe("Прекрасно отношение");
    });
});
