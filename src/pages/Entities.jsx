import { useEffect, useState } from "react"
import { getProducts } from "../services/productService"

export function Entities() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    getProducts().then(setProducts).finally(() => setLoading(false))
  }, [])

  const categories = ["all", ...new Set(products.map(p => p.category))]
  const filtered = filter === "all" ? products : products.filter(p => p.category === filter)

  return (
    <div style={{ background: "#F9F8F6", minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
      <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "60px 32px" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", color: "#1E293B", marginBottom: "8px" }}>
          Listado de Productos
        </h1>
        <p style={{ color: "#94a3b8", marginBottom: "32px" }}>Título, categoría, precio, rating y stock de cada producto.</p>

        {/* Filtros */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "32px" }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} style={{
              padding: "8px 18px", borderRadius: "100px", cursor: "pointer",
              border: filter === cat ? "none" : "1px solid #E2E8F0",
              background: filter === cat ? "#1E293B" : "white",
              color: filter === cat ? "white" : "#64748B",
              fontSize: "0.8rem", fontWeight: 500,
              textTransform: "capitalize", transition: "all 0.2s",
              boxShadow: filter === cat ? "0 4px 12px rgba(30,41,59,0.2)" : "none"
            }}>
              {cat.replace(/-/g, " ")}
            </button>
          ))}
        </div>

        {/* Lista */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} style={{ height: "80px", borderRadius: "16px", background: "#E2E8F0" }} />
            ))}
          </div>
        ) : (
          <div style={{ background: "white", borderRadius: "24px", border: "1px solid rgba(0,0,0,0.06)", overflow: "hidden", boxShadow: "0 4px 24px rgba(30,41,59,0.06)" }}>
            {filtered.map((p, i) => (
              <div key={p.id}
                style={{
                  display: "flex", alignItems: "center", gap: "16px",
                  padding: "16px 24px",
                  borderTop: i !== 0 ? "1px solid #F8FAFC" : "none",
                  transition: "background 0.2s", cursor: "pointer"
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#F9F8F6"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{
                  width: "58px", height: "58px",
                  background: "linear-gradient(145deg, #F9F8F6, #F1EFE9)",
                  borderRadius: "14px", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  flexShrink: 0, padding: "8px"
                }}>
                  <img src={p.thumbnail} alt={p.title} style={{ maxHeight: "100%", objectFit: "contain", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "0.9rem", fontWeight: 500, color: "#1E293B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {p.title}
                  </p>
                  <div style={{ display: "flex", gap: "6px", marginTop: "5px", flexWrap: "wrap" }}>
                    <span style={{ background: "#EEF2FF", color: "#4F46E5", borderRadius: "100px", padding: "2px 10px", fontSize: "0.68rem", fontWeight: 600, textTransform: "capitalize" }}>
                      {p.category.replace(/-/g, " ")}
                    </span>
                    <span style={{ background: "#F0FDF4", color: "#16A34A", borderRadius: "100px", padding: "2px 10px", fontSize: "0.68rem", fontWeight: 600 }}>
                      Stock: {p.stock}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ fontWeight: 700, color: "#1E293B", fontSize: "1rem" }}>${p.price}</p>
                  <p style={{ fontSize: "0.75rem", color: "#94A3B8", marginTop: "2px" }}>★ {p.rating}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}