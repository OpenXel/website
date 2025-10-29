import "./globals.css";

export const metadata = {
  title: "OpenXel | Your Open Ecosystem for Pixel-Perfect Solutions",
  description: "Your Open Ecosystem for Pixel-Perfect Solutions",
  icons: {
    icon: "/openxel_logo_32x32.svg",
    outerHeight:25 // or .png / .ico
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
