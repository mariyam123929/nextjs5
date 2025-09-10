import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {children}
    </div>
  );
}
