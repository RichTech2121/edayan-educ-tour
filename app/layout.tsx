import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Edayan Educ-Tour Cebu | Learning Beyond the Classroom",
  description: "A personal portfolio documenting an educational journey through Cebu — experiences, certificates, photographs, and reflections.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
