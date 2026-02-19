import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";

import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
    title: "Manga Motors Autos | Premium Car Dealer",
    description: "Nigeria's most trusted luxury car dealer. High-quality vehicles and premium automotive services.",
};

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="manga-motors-theme">
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
