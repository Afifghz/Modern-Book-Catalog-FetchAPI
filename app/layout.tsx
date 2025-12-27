import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { DM_Sans, Poppins } from "next/font/google";

export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300","400", "500","600","800","700"],
});

export const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300","400", "500","600","800","700"],
})

export const metadata: Metadata = {
  title: "ZiyadBooks Store",
  description: "Tempat Jual Buku Anak Tentang Islam",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} antialiased`}
      >
        <Header />
        <main className="mt-16 md:mt-24 mx-auto px-6 sm:px-8 lg:px-12 py-8 max-w-7xl">{children}</main>
        <Footer/>
      </body>
    </html>
  );
}
