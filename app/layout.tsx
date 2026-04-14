import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({ weight: ["400", "500", "600", "700"], subsets: ["latin"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "NutriTrack — Eat Smarter, Live Better",
  description: "AI-powered food & health tracking. Log meals, get smart recommendations, and track your wellness journey.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans bg-gray-50 text-gray-900 antialiased`}>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: { borderRadius: "12px", background: "#111827", color: "#fff", fontSize: "14px" },
              success: { iconTheme: { primary: "var(--accent)", secondary: "#fff" } },
              error:   { iconTheme: { primary: "#ef4444",  secondary: "#fff" } },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
