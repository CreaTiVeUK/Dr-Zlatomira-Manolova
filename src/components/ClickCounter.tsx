"use client";

import { useEffect } from "react";
import { conversionEventFor, trackLocation } from "@/lib/conversion-events";

/**
 * Anonymous first-party counter for call / Superdoc clicks (see
 * /api/track-click). Not consent-gated: it sends no identifier and sets
 * nothing on the device. sendBeacon survives the page handing off to the
 * phone app or opening Superdoc.
 */
export default function ClickCounter() {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const anchor = (e.target as Element | null)?.closest?.("a[href]");
            if (!anchor) return;
            const event = conversionEventFor(anchor.getAttribute("href") ?? "");
            if (!event) return;
            const body = JSON.stringify({ event, location: trackLocation(anchor), path: window.location.pathname });
            navigator.sendBeacon?.("/api/track-click", new Blob([body], { type: "application/json" }));
        };
        document.addEventListener("click", onClick, { capture: true });
        return () => document.removeEventListener("click", onClick, { capture: true });
    }, []);
    return null;
}
