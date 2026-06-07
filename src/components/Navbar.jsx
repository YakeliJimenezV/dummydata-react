import { Link, useLocation } from "react-router-dom"

export function Navbar() {
  const { pathname } = useLocation()
  return (
    <nav style={{
      fontFamily: "'DM Sans', sans-serif",
      background: "rgba(249,248,246,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(30,41,59,0.08)",
      position: "sticky", top: 0, zIndex: 50
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "14px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.45rem", color: "#1E293B", fontWeight: 700, textDecoration: "none", letterSpacing: "-0.02em" }}>
          ShopSphere ✦
        </Link>
        <div style={{ display: "flex", gap: "6px" }}>
          {[{ label: "Home", to: "/" }, { label: "Products", to: "/entities" }].map(({ label, to }) => (
            <Link key={to} to={to} style={{
              padding: "8px 20px", borderRadius: "100px", fontSize: "0.875rem",
              fontWeight: 500, textDecoration: "none", transition: "all 0.2s",
              background: pathname === to ? "#1E293B" : "transparent",
              color: pathname === to ? "white" : "#64748B",
              border: pathname === to ? "none" : "1px solid transparent"
            }}>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}