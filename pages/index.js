// pages/index.js
import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        background: "#e5e7eb",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
        Welcome to College Info Site
      </h1>
      <p style={{ marginBottom: "1rem" }}>
        Click below to view the College Information page.
      </p>
      <Link
        href="/college"
        style={{
          padding: "0.75rem 1.5rem",
          borderRadius: "999px",
          background: "#2563eb",
          color: "#ffffff",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Go to College Page
      </Link>
    </main>
  );
}
