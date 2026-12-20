import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ClosureNotice from "./ClosureNotice";

describe("ClosureNotice", () => {
    it("shows before and during the closure, including its last day", () => {
        for (const today of ["2026-12-20", "2026-12-23", "2027-01-04"]) {
            const { container, unmount } = render(<ClosureNotice lang="bg" today={today} />);
            expect(container.textContent).toContain("5 януари");
            unmount();
        }
    });

    it("hides itself once the closure is over", () => {
        const { container } = render(<ClosureNotice lang="en" today="2027-01-05" />);
        expect(container.textContent).toBe("");
    });
});
