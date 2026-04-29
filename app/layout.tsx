import "./globals.css";
// Verwijder hier de imports van Sidebar, Nav, of Header die je niet gebruikt

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className="dark">
      <body className="bg-black antialiased">
        {/* Zorg dat hier ENKEL {children} staat, zonder extra div's of nav-componenten */}
        {children}
      </body>
    </html>
  );
}