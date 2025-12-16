import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

const CLAVE = "carrito";

function cargar() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE) || "{}");
  } catch {
    return {};
  }
}

function guardar(obj) {
  localStorage.setItem(CLAVE, JSON.stringify(obj));
}

function contarItems(obj) {
  let n = 0;
  for (const k in obj) n += obj[k];
  return n;
}

function reducer(state, action) {
  const next = { ...state };

  if (action.type === "AGREGAR") {
    const { id, size } = action.payload;
    const key = `${id}-${size}`;
    next[key] = (next[key] || 0) + 1;
    return next;
  }

  if (action.type === "SET_QTY") {
    const { key, qty } = action.payload;
    const v = Number.isFinite(qty) ? qty : 0;
    if (v <= 0) delete next[key];
    else next[key] = v;
    return next;
  }

  if (action.type === "QUITAR") {
    delete next[action.payload.key];
    return next;
  }

  if (action.type === "VACIAR") {
    return {};
  }

  return state;
}

const CarritoContexto = createContext(null);

export function ProveedorCarrito({ children }) {
  const [carrito, dispatch] = useReducer(reducer, undefined, cargar);

  useEffect(() => {
    guardar(carrito);
    const total = contarItems(carrito);
    window.dispatchEvent(
      new CustomEvent("carrito:cambio", { detail: { total } })
    );
  }, [carrito]);

  const api = useMemo(() => {
    return {
      carrito,
      cantidadTotal: contarItems(carrito),
      agregar: (id, size) =>
        dispatch({ type: "AGREGAR", payload: { id, size } }),
      setQty: (key, qty) =>
        dispatch({ type: "SET_QTY", payload: { key, qty } }),
      quitar: (key) => dispatch({ type: "QUITAR", payload: { key } }),
      vaciar: () => dispatch({ type: "VACIAR" }),
    };
  }, [carrito]);

  return (
    <CarritoContexto.Provider value={api}>{children}</CarritoContexto.Provider>
  );
}

export function useCarrito() {
  const ctx = useContext(CarritoContexto);
  if (!ctx)
    throw new Error("useCarrito debe usarse dentro de ProveedorCarrito");
  return ctx;
}
