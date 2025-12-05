import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import React from "react";

export const metadata = {
  title: "Atk Empire",
  description: "Next.js Auth Demo",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
