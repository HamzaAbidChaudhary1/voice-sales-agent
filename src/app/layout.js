import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "VoiceAgent — AI Sales Dashboard",
  description:
    "Automated outbound voice sales agent dashboard. View call history, transcripts, recordings, and manage outbound calls.",
  keywords: "voice agent, AI sales, call dashboard, twilio, sales automation",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      style={{ colorScheme: "dark" }}
    >
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Sidebar />
        <main className="main-content">{children}</main>
      </body>
    </html>
  );
}
