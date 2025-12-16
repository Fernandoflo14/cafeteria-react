import { useEffect, useMemo, useState } from "react";

function pad2(n) {
  return String(n).padStart(2, "0");
}

export default function RelojEstado() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hora = useMemo(() => {
    return `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(
      now.getSeconds()
    )}`;
  }, [now]);

  const estado = useMemo(() => {
    const h = now.getHours();
    return h >= 8 && h < 20 ? "Abierto" : "Cerrado";
  }, [now]);

  return (
    <>
      <span className="pill">
        Ahora: <span>{hora}</span>
      </span>
      <span className="pill">{estado}</span>
    </>
  );
}
