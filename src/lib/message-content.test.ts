import { describe, expect, it } from "vitest";
import { messageContentSchema } from "./message-content";

describe("message content", () => {
    it.each(["", "   "])("rejects empty content: %j", (input) => {
        expect(messageContentSchema.safeParse(input).success).toBe(false);
    });
    it("keeps the text exactly as typed, including < and >", () => {
        expect(messageContentSchema.parse("  Температура < 38, но > 37.5 <3  ")).toBe("Температура < 38, но > 37.5 <3");
    });
    it("limits the length", () => {
        expect(messageContentSchema.safeParse("a".repeat(2001)).success).toBe(false);
    });
});
