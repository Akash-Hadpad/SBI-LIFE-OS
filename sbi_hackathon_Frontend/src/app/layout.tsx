import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConsentProvider } from "@/context/ConsentContext";
import NavigationWrapper from "@/components/layout/NavigationWrapper";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "LIFEOS",
  description: "Your AI-Powered Life Partner from SBI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <ConsentProvider>
          <NavigationWrapper>
            {children}
          </NavigationWrapper>
        </ConsentProvider>
      </body>
    </html>
  );
}
