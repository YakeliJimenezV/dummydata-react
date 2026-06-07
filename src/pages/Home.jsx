import { useEffect, useState } from "react"
import { getProducts } from "../services/productService"
import { ProductCard } from "../components/ProductCard"

export function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts().then(setProducts).finally(() => setLoading(false))
  }, [])

  return (
    <div style={{ background: "#F9F8F6", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, #1E293B 0%, #334155 60%, #1E293B 100%)",
        padding: "100px 20px", textAlign: "center", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(251,191,116,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(167,215,180,0.1) 0%, transparent 50%)"
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <span style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.08)",
            color: "rgba(255,255,255,0.7)",
            borderRadius: "100px", padding: "6px 20px", fontSize: "0.75rem",
            letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "28px",
            border: "1px solid rgba(255,255,255,0.12)"
          }}>
            ✦ Catálogo Digital 2026
          </span>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            color: "white", fontWeight: 700, lineHeight: 1.1, marginBottom: "16px"
          }}>
            ShopSphere
          </h1>
          <p style={{
            color: "rgba(255,255,255,0.5)", fontSize: "1rem",
            maxWidth: "420px", margin: "0 auto", lineHeight: 1.7
          }}>
            Descubre miles de productos organizados por categoría, precio y valoración.
          </p>
        </div>
      </section>

      {/* Grid */}
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "60px 32px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "36px" }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "#1E293B", marginBottom: "4px" }}>
              Todos los productos
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "0.875rem" }}>Explora nuestra colección completa</p>
          </div>
          <span style={{
            background: "#EEF2FF", color: "#6366f1",
            borderRadius: "100px", padding: "6px 16px",
            fontSize: "0.8rem", fontWeight: 600
          }}>
            {products.length} items
          </span>
        </div>
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "24px" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{ height: "380px", borderRadius: "24px", background: "#eee", animation: "pulse 1.5s infinite" }} />
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "24px" }}>
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </main>
    </div>
  )
}