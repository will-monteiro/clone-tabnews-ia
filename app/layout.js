export const metadata = {
  title: "Clone TabNews",
  description: "Clone do TabNews feito no curso.dev",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
