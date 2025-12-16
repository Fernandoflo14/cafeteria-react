import { useEffect, useState } from "react";
import { obtenerProductos } from "../services/productosApi";

export function useProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  async function recargar() {
    try {
      setCargando(true);
      setError("");
      const data = await obtenerProductos();
      setProductos(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e?.message || "Error cargando productos");
      setProductos([]);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    recargar();
  }, []);

  return { productos, cargando, error, recargar };
}
