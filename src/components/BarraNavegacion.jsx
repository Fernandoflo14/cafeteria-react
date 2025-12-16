import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

function leerTotalInicial() {
  try {
    const obj = JSON.parse(localStorage.getItem("carrito") || "{}");
    return Object.values(obj).reduce((a, b) => a + b, 0);
  } catch {
    return 0;
  }
}

export default function BarraNavegacion() {
  const [total, setTotal] = useState(() => leerTotalInicial());

  useEffect(() => {
    const handler = (e) => setTotal(e.detail?.total ?? 0);
    window.addEventListener("carrito:cambio", handler);
    return () => window.removeEventListener("carrito:cambio", handler);
  }, []);

  const claseLink = ({ isActive }) =>
    isActive ? "nav__link nav__link--activo" : "nav__link";

  return (
    <header className="topbar">
      <div className="wrap nav">
        <NavLink className="brand" to="/">
          CAFÉ
        </NavLink>

        <nav className="links">
          <NavLink to="/" end className={claseLink}>
            Inicio
          </NavLink>

          <NavLink to="/menu" className={claseLink}>
            Menú
          </NavLink>

          <NavLink to="/carrito" className={claseLink}>
            Carrito {total > 0 ? `(${total})` : ""}
          </NavLink>

          <NavLink to="/contacto" className={claseLink}>
            Contacto
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
