export async function obtenerProductos() {
  const res = await fetch("/productos.json");
  if (!res.ok) throw new Error("No se pudo cargar productos.json");
  return await res.json();
}
