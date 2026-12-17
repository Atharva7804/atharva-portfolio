
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atharva Rajendra Morajkar | Software Developer",
  description:
    "Portfolio of Atharva Rajendra Morajkar, Computer Engineering graduate and Software Developer Intern experienced in React.js, Node.js, Express.js, Java, Spring Boot and SQL.",
  keywords: [
    "Atharva Rajendra Morajkar",
    "Software Developer",
    "Java Developer",
    "React Developer",
    "Spring Boot",
    "Computer Engineering",
    "Software Developer Intern",
    "Portfolio",
  ],
  authors: [
    {
      name: "Atharva Rajendra Morajkar",
    },
  ],
  openGraph: {
    title: "Atharva Rajendra Morajkar | Developer Portfolio",
    description:
      "Computer Engineering graduate showcasing software development experience, projects and technical skills.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
