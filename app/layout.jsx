import "./globals.css";
import { Sora, Inter } from "next/font/google";
import { ThemeProvider } from "@/lib/theme-context";

const display = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Avinash Kumar | Full Stack MERN Developer",
  description:
    "Avinash Kumar — CSE student and passionate Full Stack MERN enthusiast crafting digital experiences with modern web technologies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} font-body antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
