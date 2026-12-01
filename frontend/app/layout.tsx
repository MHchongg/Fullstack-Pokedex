import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Pokédex",
    description: "Explore and discover Pokémon",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
