import "./globals.css";

export const metadata = {
  title: "MANY NFT AI",
  description: "MANY NFT AI Mining Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
