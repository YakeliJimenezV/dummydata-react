import { useState } from "react"

const categoryColors = {
  smartphones: { bg: "#FEF3C7", color: "#92400E" },
  laptops: { bg: "#DBEAFE", color: "#1E40AF" },
  fragrances: { bg: "#FCE7F3", color: "#9D174D" },
  skincare: { bg: "#D1FAE5", color: "#065F46" },
  groceries: { bg: "#FEF9C3", color: "#713F12" },
  "home-decoration": { bg: "#EDE9FE", color: "#5B21B6" },
  furniture: { bg: "#FFEDD5", color: "#9A3412" },
  tops: { bg: "#E0F2FE", color: "#075985" },
  "womens-dresses": { bg: "#FCE7F3", color: "#9D174D" },
  "womens-shoes": { bg: "#FDF4FF", color: "#7E22CE" },
  "mens-shirts": { bg: "#ECFDF5", color: "#065F46" },
  "mens-shoes": { bg: "#FFF7ED", color: "#9A3412" },
  "mens-watches": { bg: "#F0FDF4", color: "#166534" },
  "womens-watches": { bg: "#FDF2F8", color: "#9D174D" },
  "womens-bags": { bg: "#FFF1F2", color: "#9F1239" },
  "womens-jewellery": { bg: "#FFFBEB", color: "#92400E" },
  sunglasses: { bg: "#EFF6FF", color: "#1D4ED8" },
  automotive: { bg: "#F1F5F9", color: "#334155" },
  motorcycle: { bg: "#FEF2F2", color: "#991B1B" },
  lighting: { bg: "#FEFCE8", color: "#854D0E" },
}

export function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false)
  const badge = categoryColors[product.category] || { bg: "#F1F5F9", color: "#475569" }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "white",
        borderRadius: "24px",
        overflow: "hidden",
        border: "1px solid rgba(0,0,0,0.06)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
        transform: hovered ? "translateY(-8px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered
          ? "0 24px 48px rgba(30,41,59,0.14), 0 8px 16px rgba(30,41,59,0.08)"
          : "0 4px 16px rgba(30,41,59,0.06)"
      }}
    >
      {/* Image area */}
      <div style={{
        background: "linear-gradient(145deg, #F9F8F6 0%, #F1EFE9 100%)",
        padding: "28px",
        height: "210px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative"
      }}>
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{
            maxHeight: "155px", maxWidth: "100%", objectFit: "contain",
            transition: "transform 0.35s ease",
            transform: hovered ? "scale(1.1)" : "scale(1)",
            filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.12))"
          }}
        />
      </div>

      {/* Info */}
      <div style={{ padding: "20px 22px 22px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
        <span style={{
          display: "inline-block",
          background: badge.bg, color: badge.color,
          borderRadius: "100px", padding: "4px 12px",
          fontSize: "0.68rem", fontWeight: 700,
          textTransform: "capitalize", width: "fit-content",
          letterSpacing: "0.03em"
        }}>
          {product.category.replace(/-/g, " ")}
        </span>

        <p style={{
          fontSize: "0.92rem", color: "#1E293B", fontWeight: 500, lineHeight: 1.45,
          display: "-webkit-box", WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical", overflow: "hidden"
        }}>
          {product.title}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto", paddingTop: "8px", borderTop: "1px solid #F1F5F9" }}>
          <span style={{ fontSize: "1.35rem", fontWeight: 700, color: "#1E293B" }}>
            ${product.price}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ fontSize: "0.8rem", color: "#F59E0B" }}>★</span>
            <span style={{ fontSize: "0.8rem", color: "#64748B", fontWeight: 500 }}>{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  )
}