import { precioPorTamano } from "../utils/precios";

export default function ProductoCard({
  producto,
  tamano,
  onCambiarTamano,
  onAgregar,
  textoBoton = "Agregar",
}) {
  const precio = precioPorTamano(producto.base, tamano);

  return (
    <article className="item">
      <img src={producto.img} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <span className="badge">{producto.categoria}</span>

      <div className="row">
        <label>
          Tamaño{" "}
          <select
            value={tamano}
            onChange={(e) => onCambiarTamano(producto.id, e.target.value)}
          >
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
          </select>
        </label>

        <span className="price">Bs {precio.toFixed(2)}</span>
      </div>

      <div className="row">
        <button onClick={() => onAgregar(producto.id, tamano)}>
          {textoBoton}
        </button>
      </div>
    </article>
  );
}
