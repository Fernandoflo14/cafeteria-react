# Cafetería - Proyecto Final (React + Vite)

Aplicación web para una cafetería con menú, carrito y contacto.  
Incluye routing, componentes reutilizables, manejo de estado, eventos personalizados y consumo de API mock con loading/error.

## Tecnologías

- React + Vite
- React Router DOM
- CSS (estilos propios)

## Estructura

- `src/pages`: páginas (Inicio, Menú, Carrito, Contacto)
- `src/components`: componentes reutilizables (BarraNavegacion, ProductoCard, etc.)
- `src/contexto`: manejo global del carrito
- `src/hooks`: hooks reutilizables (productos)
- `public/img`: imágenes del proyecto
- `public/productos.json`: API mock (fetch) de productos

## Funcionalidades

- Navegación con React Router
- Menú con selección de tamaño (S/M/L/XL) y precios dinámicos
- Carrito persistente con localStorage
- Evento personalizado `carrito:cambio` para actualizar contador en la barra
- Consumo de “API mock” con `fetch("/productos.json")` y estados `loading/error`

## Instalación y ejecución

```bash
npm install
npm run dev
```
