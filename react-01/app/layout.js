import "./globals.css";

export const metadata = {
  title: "Isa's Cestas",
  description: "Cestas de presente feitas com carinho.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}
