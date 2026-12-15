/**
 * Fotos de la presentación de inicio (componente IntroPortada).
 *
 * En cada visita se eligen al azar las que se muestran: 3 de `hombre` y 3 de `mujer`.
 * Las rutas son archivos dentro de /public/intro (ideal: WebP, de 800 px de alto).
 * Si hay menos de 3 fotos de algún grupo, la presentación no se muestra (ver HAY_PRESENTACION).
 */
export const FOTOS_INTRO: { hombre: string[]; mujer: string[] } = {
  hombre: [],
  mujer: [],
};

/** La presentación solo se muestra si hay fotos suficientes de cada grupo (3 para llenar las tarjetas). */
export const HAY_PRESENTACION = FOTOS_INTRO.hombre.length >= 3 && FOTOS_INTRO.mujer.length >= 3;
