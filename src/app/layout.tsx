import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "N7 | The New Foundation of Modern Banking",
  description: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation in digital banking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
