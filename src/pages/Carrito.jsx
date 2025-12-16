import "../styles/carrito.css";
import { Link } from "react-router-dom";
import { useMemo } from "react";
import BarraNavegacion from "../components/BarraNavegacion";
import RelojEstado from "../components/RelojEstado";
import PiePagina from "../components/PiePagina";
import { esHappyHour, precioPorTamano } from "../utils/precios";
import { useCarrito } from "../contexto/CarritoContexto";
import { useProductos } from "../hooks/useProductos";

function buscarProducto(id, productos) {
  return productos.find((p) => p.id === id) || null;
}

export default function Carrito() {
  const { carrito, cantidadTotal, setQty, quitar, vaciar } = useCarrito();
  const { productos, cargando, error, recargar } = useProductos();

  const lineas = useMemo(() => {
    return Object.keys(carrito)
      .map((key) => {
        const [idStr, size = "S"] = key.split("-");
        const id = parseInt(idStr, 10);
        const qty = carrito[key];
        const p = buscarProducto(id, productos);
        if (!p) return null;

        const unit = precioPorTamano(p.base, size);
        const sub = unit * qty;
        return { key, id, size, qty, nombre: p.nombre, unit, sub };
      })
      .filter(Boolean);
  }, [carrito, productos]);

  const subtotal = useMemo(
    () => lineas.reduce((acc, it) => acc + it.sub, 0),
    [lineas]
  );
  const descuento = useMemo(
    () => (esHappyHour(new Date()) ? subtotal * 0.2 : 0),
    [subtotal]
  );
  const total = useMemo(() => subtotal - descuento, [subtotal, descuento]);

  function onFinalizar() {
    if (cantidadTotal === 0) return alert("Carrito vacío.");
    alert(
      `Pedido confirmado.\nÍtems: ${cantidadTotal}\nTotal: Bs ${total.toFixed(
        2
      )}`
    );
    vaciar();
  }

  return (
    <>
      <BarraNavegacion />

      <main className="wrap">
        <section className="cart-hero">
          <div className="cart-hero__text">
            <p className="kicker">Tu orden</p>
            <h1>Carrito</h1>
            <p className="lead">
              Edita cantidades o confirma tu compra. Descuento 16:00–18:00.
            </p>

            <div className="cta-row">
              <Link to="/menu" className="btn ghost">
                Volver al menú
              </Link>
              <RelojEstado />
            </div>

            <div className="status">
              Ítems actuales: <strong>{cantidadTotal}</strong>
            </div>
          </div>

          <figure className="cart-hero__media">
            <img src="/img/beans.jpg" alt="Granos de café" />
          </figure>
        </section>

        {cargando && <p>Cargando productos...</p>}
        {!cargando && error && (
          <div className="empty">
            <p>Error: {error}</p>
            <button className="btn" type="button" onClick={recargar}>
              Reintentar
            </button>
          </div>
        )}

        <section className="cart">
          <table className="tabla" aria-label="Carrito">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Tamaño</th>
                <th>Precio</th>
                <th>Cant.</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {lineas.map((it) => (
                <tr key={it.key}>
                  <td>{it.nombre}</td>
                  <td>{it.size}</td>
                  <td>Bs {it.unit.toFixed(2)}</td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      value={it.qty}
                      onChange={(e) => {
                        const v = parseInt(e.target.value, 10);
                        setQty(it.key, Number.isNaN(v) ? 0 : v);
                      }}
                    />
                  </td>
                  <td>Bs {it.sub.toFixed(2)}</td>
                  <td>
                    <button onClick={() => quitar(it.key)}>Quitar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {lineas.length === 0 && (
            <div className="empty">
              Carrito vacío. <Link to="/menu">Ir al menú →</Link>
            </div>
          )}
        </section>

        <section className="resumen">
          <div className="totales">
            <div>
              Subtotal: <strong>Bs {subtotal.toFixed(2)}</strong>
            </div>
            <div>
              Descuento: <strong>Bs {descuento.toFixed(2)}</strong>
            </div>
            <div>
              Total: <strong>Bs {total.toFixed(2)}</strong>
            </div>
            <small className="muted">Happy hour activo aplica −20%</small>
          </div>

          <div className="acciones">
            <Link to="/menu" className="btn ghost">
              Seguir comprando
            </Link>
            <button className="btn danger" type="button" onClick={vaciar}>
              Vaciar
            </button>
            <button className="btn" type="button" onClick={onFinalizar}>
              Finalizar compra
            </button>
          </div>
        </section>
      </main>

      <PiePagina />
    </>
  );
}
