import "../styles/menu.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import BarraNavegacion from "../components/BarraNavegacion";
import RelojEstado from "../components/RelojEstado";
import PiePagina from "../components/PiePagina";
import { useCarrito } from "../contexto/CarritoContexto";
import { useProductos } from "../hooks/useProductos";
import ProductoCard from "../components/ProductoCard";

export default function Menu() {
  const { cantidadTotal, agregar } = useCarrito();
  const { productos, cargando, error, recargar } = useProductos();

  const [tamanoPorId, setTamanoPorId] = useState({});
  const [agregadoId, setAgregadoId] = useState(null);

  function tamanoActual(id) {
    return tamanoPorId[id] || "S";
  }

  function onCambiarTamano(id, value) {
    setTamanoPorId((prev) => ({ ...prev, [id]: value }));
  }

  function onAgregar(id, tamano) {
    agregar(id, tamano);
    setAgregadoId(id);
    setTimeout(() => setAgregadoId(null), 800);
  }

  return (
    <>
      <BarraNavegacion />

      <main className="wrap">
        <section className="menu-hero">
          <div className="menu-hero__text">
            <p className="kicker">Nuestro menú</p>
            <h1>Productos de cafetería</h1>
            <p className="lead">
              Cargados con fetch desde productos.json (API mock) con
              loading/error.
            </p>

            <div className="cta-row">
              <Link className="btn" to="/carrito">
                Ver carrito
              </Link>
              <RelojEstado />
            </div>

            <div className="status">
              Carrito: <span>{cantidadTotal} ítems</span>
            </div>
          </div>

          <figure className="menu-hero__media">
            <img src="/img/about-barista.jpg" alt="Barista preparando café" />
          </figure>
        </section>

        <section className="grid">
          {cargando && <p>Cargando productos...</p>}

          {!cargando && error && (
            <div className="empty">
              <p>Error: {error}</p>
              <button className="btn" type="button" onClick={recargar}>
                Reintentar
              </button>
            </div>
          )}

          {!cargando &&
            !error &&
            productos.map((p) => (
              <ProductoCard
                key={p.id}
                producto={p}
                tamano={tamanoActual(p.id)}
                onCambiarTamano={onCambiarTamano}
                onAgregar={onAgregar}
                textoBoton={agregadoId === p.id ? "Agregado ✓" : "Agregar"}
              />
            ))}
        </section>
      </main>

      <PiePagina />
    </>
  );
}
