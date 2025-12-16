import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { ProveedorCarrito } from "./contexto/CarritoContexto.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ProveedorCarrito>
      <App />
    </ProveedorCarrito>
  </React.StrictMode>
);
