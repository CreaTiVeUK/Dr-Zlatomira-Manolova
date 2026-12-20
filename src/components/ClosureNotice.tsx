import StatusBanner from "./StatusBanner";
import { CLOSURE } from "@/lib/practice";

// shortcut: wording is written for the current CLOSURE; update both together for the next one.
const TEXT = {
    bg: "Кабинетът няма прием от 23 декември до 4 януари включително. Приемът се възобновява във вторник, 5 януари.",
    en: "The practice is closed from 23 December to 4 January inclusive. Appointments resume on Tuesday 5 January.",
};

/** Sitewide holiday notice; renders nothing once the closure is over. */
export default function ClosureNotice({ lang, today = sofiaToday() }: { lang: "bg" | "en"; today?: string }) {
    if (today > CLOSURE.to) return null;
    return (
        <div className="container closure-notice">
            {/* Warning colours, but info's polite role: a passive notice must not interrupt on every page load. */}
            <StatusBanner variant="info" className="status-banner--warning">
                <strong>{TEXT[lang]}</strong>
            </StatusBanner>
        </div>
    );
}

/** YYYY-MM-DD in Sofia, so the notice flips at local midnight, not UTC. */
function sofiaToday(): string {
    return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Sofia" });
}
