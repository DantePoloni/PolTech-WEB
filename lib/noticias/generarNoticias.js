/**
 * Funciones puras para generar noticias de precios a partir de un
 * snapshot de hoy comparado contra el snapshot guardado de la corrida anterior.
 */

function calcularPromedio(precios) {
  const validos = precios.filter((p) => typeof p === "number" && !isNaN(p));
  if (!validos.length) return null;
  return validos.reduce((a, b) => a + b, 0) / validos.length;
}

/**
 * Redacta el título y detalle de una noticia según el % de cambio.
 */
function generarTextoNoticia({ nombreCategoria, cambioPorcentual }) {
  const subio = cambioPorcentual > 0;
  const abs = Math.abs(cambioPorcentual).toFixed(1);

  return {
    titulo: subio
      ? `Subida de precios en ${nombreCategoria}`
      : `Bajan los precios en ${nombreCategoria}`,
    detalle: subio
      ? `El precio promedio de ${nombreCategoria} subió un ${abs}% respecto a la última actualización.`
      : `El precio promedio de ${nombreCategoria} bajó un ${abs}% respecto a la última actualización.`,
  };
}

export { calcularPromedio, generarTextoNoticia };