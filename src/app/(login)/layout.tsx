import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Login | Notes App",
	description: "Login page for Notes App",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}