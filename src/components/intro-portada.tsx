"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FOTOS_INTRO } from "@/lib/intro-fotos";

const TARJETAS = 6;

/** Elige `n` fotos distintas al azar (mezcla parcial de Fisher-Yates). */
function elegirAlAzar(lista: string[], n: number): string[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia.slice(0, n);
}

/**
 * Presentación al entrar al sitio: columnas de ropa urbana que suben una por una, el nombre de
 * la tienda y una salida hacia arriba. Todo el movimiento es CSS (ver globals.css, "Presentación").
 * Se muestra una vez por pestaña: la marca `data-intro` la pone el script de layout.tsx antes de
 * pintar la página, así que la presentación nunca aparece en blanco ni en las visitas siguientes.
 */
export function IntroPortada() {
  // Una foto por tarjeta; las tarjetas pares son de hombre y las impares de mujer.
  const [fotos, setFotos] = useState<(string | undefined)[]>([]);

  useEffect(() => {
    // Se elige al azar solo en el navegador, después de cargar: el servidor no puede saberlo.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- elegir las fotos al azar al cargar
    setFotos(
      Array.from({ length: TARJETAS }, (_, i) => {
        const lista = i % 2 === 0 ? FOTOS_INTRO.hombre : FOTOS_INTRO.mujer;
        return elegirAlAzar(lista, 3)[Math.floor(i / 2)];
      }),
    );
    try {
      sessionStorage.setItem("lu-intro", "1");
    } catch {
      // Sin almacenamiento: la presentación puede volver a aparecer, no pasa nada grave.
    }
  }, []);

  const saltar = () => {
    document.documentElement.setAttribute("data-intro", "visto");
  };

  return (
    <section id="intro-portada" aria-label="Presentación de la tienda">
      <button type="button" className="intro-saltar" onClick={saltar}>
        Saltar
      </button>

      <div className="intro-grilla" aria-hidden="true">
        {Array.from({ length: TARJETAS }, (_, i) => (
          <figure key={i} className="intro-tarjeta" style={{ "--i": i } as React.CSSProperties}>
            {fotos[i] && (
              <Image src={fotos[i]} alt="" fill sizes="(min-width: 768px) 17vw, 33vw" className="intro-foto" />
            )}
            <figcaption className="intro-etiqueta">{i % 2 === 0 ? "Hombre" : "Mujer"}</figcaption>
          </figure>
        ))}
      </div>

      <div className="intro-marca">
        <span className="intro-marca-nombre">Lu</span>
        <span className="intro-marca-linea">Indumentaria</span>
      </div>
    </section>
  );
}
