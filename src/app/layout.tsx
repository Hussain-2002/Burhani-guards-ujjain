import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata: Metadata = {
  title: "Burhani Guard International",
  description: "Burhani Guard Ujjain Official Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Wrap children with ClientLayout so client features work */}
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
