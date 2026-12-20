"use client";

import { SessionProvider } from "next-auth/react";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

import { ThemeProvider } from "./ThemeProvider";

export function Providers({ children, initialLanguage, nonce }: { children: React.ReactNode; initialLanguage?: "en" | "bg"; nonce?: string }) {
    return (
        <SessionProvider>
            <LanguageProvider initialLanguage={initialLanguage}>
                <ThemeProvider
                    attribute="class"
                    // Light by default: the audience is mostly parents on phones,
                    // and the light theme is the warm one. The toggle still
                    // switches to dark and remembers the choice.
                    defaultTheme="light"
                    enableSystem={false}
                    disableTransitionOnChange
                    nonce={nonce}
                >
                    {children}
                </ThemeProvider>
            </LanguageProvider>
        </SessionProvider>
    );
}
