import "./globals.css";
import React from "react";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        <title>Пример Dashboard</title>
      </head>
      <body>
        <header style={{ padding: "10px", backgroundColor: "#ddd" }}>
          <nav>
            <Link href="/">Главная</Link> | <Link href="/dashboard">Dashboard</Link>
          </nav>
        </header>

        <main style={{ padding: "20px" }}>{children}</main>

        <footer
          style={{
            padding: "10px",
            backgroundColor: "#ddd",
            marginTop: "40px",
            textAlign: "center",
          }}
        >
          © 2025 Пример проекта
        </footer>
      </body>
    </html>
  );
}
