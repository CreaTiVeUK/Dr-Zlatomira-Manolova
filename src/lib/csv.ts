export function csvEscape(value: unknown): string {
    if (value === null || value === undefined) return "";
    let str = String(value);
    // Names come from public sign-up: a leading = + - @ (or tab/CR) would make
    // Excel run the cell as a formula. A leading ' forces it to plain text.
    if (/^[=+\-@\t\r]/.test(str)) str = `'${str}`;
    if (/[",\n\r]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
}
