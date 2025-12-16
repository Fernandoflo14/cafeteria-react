import "../styles/contacto.css";
import { useState } from "react";
import BarraNavegacion from "../components/BarraNavegacion";
import RelojEstado from "../components/RelojEstado";
import PiePagina from "../components/PiePagina";

export default function Contacto() {
  const [estado, setEstado] = useState("Listo para enviar");

  function onSubmit(e) {
    e.preventDefault();
    const ticket = Math.floor(1000 + Math.random() * 9000);
    setEstado(`Enviado ✓ Ticket #${ticket}`);
    e.currentTarget.reset();
  }

  return (
    <>
      <BarraNavegacion />

      <main className="wrap">
        <section className="contact-hero">
          <div className="contact-hero__text">
            <p className="kicker">Soporte</p>
            <h1>Contacto</h1>
            <p className="lead">
              Escribe tu consulta. Respondemos en horario 08:00–20:00.
            </p>

            <div className="cta-row">
              <RelojEstado />
            </div>
          </div>

          <figure className="contact-hero__media">
            <a
              className="link"
              href="https://maps.app.goo.gl/s1zDCiTBefc6ESpa7?g_st=aw"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/img/mapa.jpg" alt="Mapa de ubicación" />
            </a>
          </figure>
        </section>

        <section className="grid-2">
          <article className="card">
            <h2>Escríbenos</h2>

            <form onSubmit={onSubmit}>
              <div className="row">
                <label>
                  Nombre
                  <input name="nombre" required placeholder="Tu nombre" />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="tu@correo.com"
                  />
                </label>
              </div>

              <label>
                Motivo
                <select name="motivo" defaultValue="consulta">
                  <option value="consulta">Consulta general</option>
                  <option value="pedido">Estado de pedido</option>
                  <option value="sugerencia">Sugerencia</option>
                </select>
              </label>

              <label>
                Mensaje
                <textarea
                  name="mensaje"
                  rows={6}
                  required
                  placeholder="Escribe aquí..."
                ></textarea>
              </label>

              <div className="actions">
                <button type="submit" className="btn">
                  Enviar
                </button>
                <span className="pill muted">{estado}</span>
              </div>
            </form>
          </article>

          <aside className="card">
            <h2>Información</h2>
            <ul className="list">
              <li>
                <strong>Tel:</strong> +591 70000000
              </li>
              <li>
                <strong>Email:</strong> cafe@demo.com
              </li>
              <li>
                <strong>Dirección:</strong> Av. Principal 123
              </li>
            </ul>

            <h3>Horarios</h3>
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

            <h3>Guía rápida</h3>
            <ol className="steps">
              <li>Completa el formulario.</li>
              <li>Recibirás un número de ticket.</li>
              <li>Te contactaremos por email.</li>
            </ol>
          </aside>
        </section>
      </main>

      <PiePagina />
    </>
  );
}
