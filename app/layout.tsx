import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import { APP_DESCRIPTION, APP_NAME, APP_SUBTITLE } from "@/utils/constants";
import "./globals.css";

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const themeBootScript = `
  (function () {
    try {
      var stored = window.localStorage.getItem("expensemate_theme");
      var theme = stored ? JSON.parse(stored) : "light";
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch (error) {
      document.documentElement.classList.remove("dark");
    }
  })();
`;

export const metadata: Metadata = {
  title: `${APP_NAME} | ${APP_SUBTITLE}`,
  description: APP_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
