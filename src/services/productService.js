const BASE_URL = "https://dummyjson.com"

export async function getProducts() {
  const res = await fetch(`${BASE_URL}/products?limit=30`)
  if (!res.ok) throw new Error("Error al obtener productos")
  const data = await res.json()
  return data.products
}