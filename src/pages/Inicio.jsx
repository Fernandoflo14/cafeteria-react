import "../styles/inicio.css";
import { Link } from "react-router-dom";
import BarraNavegacion from "../components/BarraNavegacion";
import RelojEstado from "../components/RelojEstado";
import PiePagina from "../components/PiePagina";

export default function Inicio() {
  return (
    <>
      <BarraNavegacion />

      <main className="wrap">
        <section className="hero">
          <div className="hero-text">
            <p className="kicker">Cafetería</p>
            <h1>Café fresco para tu día</h1>
            <p className="lead">
              Explora el <strong>menú</strong>, arma tu <strong>orden</strong> y
              contáctanos.
            </p>

            <div className="cta-row">
              <Link className="btn" to="/menu">
                Ver menú
              </Link>
              <RelojEstado />
            </div>

            <div className="sizes">
              <span className="size">Tamaño S</span>
              <span className="size">Tamaño M</span>
              <span className="size">Tamaño L</span>
              <span className="size">Tamaño XL</span>
            </div>
          </div>

          <div className="hero-media">
            <img src="/img/hero-taza.jpg" alt="Taza de café vista superior" />
          </div>
        </section>

        <section className="about">
          <div className="about-text">
            <h2>Sobre nosotros</h2>
            <p>
              Preparamos café de especialidad con granos seleccionados. Nuestro
              objetivo es un sabor estable y un servicio claro.
            </p>
            <ul className="list">
              <li>Origen controlado</li>
              <li>Leches y alternativas</li>
              <li>Postres simples</li>
            </ul>
          </div>

          <figure className="about-media">
            <img src="/img/about-barista.jpg" alt="Barista preparando café" />
          </figure>
        </section>

        <section className="destacados">
          <header className="sec-head">
            <h2>Destacados del menú</h2>
            <Link className="link" to="/menu">
              Abrir menú →
            </Link>
          </header>

          <div className="cards">
            <figure className="card">
              <img src="/img/menu-1.jpg" alt="Espresso" />
              <figcaption>Espresso · Bs 10</figcaption>
            </figure>
            <figure className="card">
              <img src="/img/menu-2.jpg" alt="Latte" />
              <figcaption>Latte · Bs 14</figcaption>
            </figure>
            <figure className="card">
              <img src="/img/menu-3.jpg" alt="Capuchino" />
              <figcaption>Capuchino · Bs 15</figcaption>
            </figure>
            <figure className="card">
              <img src="/img/menu-4.jpg" alt="Moca" />
              <figcaption>Moca · Bs 16</figcaption>
            </figure>
            <figure className="card">
              <img src="/img/menu-5.jpg" alt="Americano" />
              <figcaption>Americano · Bs 12</figcaption>
            </figure>
            <figure className="card">
              <img src="/img/menu-6.jpg" alt="Cold Brew" />
              <figcaption>Cold Brew · Bs 18</figcaption>
            </figure>
          </div>
        </section>

        <section className="pasos">
          <h2>Cómo ordenar</h2>
          <div className="steps">
            <div className="step">
              <div className="num">1</div>
              <p>
                Entra a <Link to="/menu">Menú</Link> y elige tus bebidas.
              </p>
            </div>
            <div className="step">
              <div className="num">2</div>
              <p>
                Revisa cantidades en <Link to="/carrito">Carrito</Link>.
              </p>
            </div>
            <div className="step">
              <div className="num">3</div>
              <p>Confirma y recibe el total con descuento si aplica.</p>
            </div>
          </div>
        </section>

        <section className="horarios">
          <div className="box">
            <h2>Horarios</h2>
            <table className="tabla">
              <tbody>
                <tr>
                  <th>Día</th>
                  <th>Horas</th>
                </tr>
                <tr>
                  <td>Lun–Vie</td>
                  <td>08:00–20:00</td>
                </tr>
                <tr>
                  <td>Sábado</td>
                  <td>09:00–18:00</td>
                </tr>
                <tr>
                  <td>Domingo</td>
                  <td>Cerrado</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="box">
            <h2>Promos</h2>
            <p>Happy hour 16:00–18:00 · −20% en bebidas.</p>
            <figure>
              <img src="/img/beans.jpg" alt="Granos de café" />
            </figure>
          </div>
        </section>

        <section className="ubicacion">
          <h2>Ubicación</h2>
          <div className="mapa">
            <a
              className="link"
              href="https://maps.app.goo.gl/s1zDCiTBefc6ESpa7?g_st=aw"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/img/mapa.jpg" alt="Mapa de ubicación" />
            </a>
          </div>
          <p>
            Av. Principal 123 ·{" "}
            <Link className="link" to="/contacto">
              Contacto →
            </Link>
          </p>
        </section>
      </main>

      <PiePagina />
    </>
  );
}
