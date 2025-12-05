import "./globals.css";
import { AuthProvider } from "./context/AuthContext";

export const metadata = {
  title: "Atk Empire",
  description: "Next.js Auth Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
