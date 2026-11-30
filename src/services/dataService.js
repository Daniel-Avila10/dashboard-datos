import datosSimulados from './datosSimulados.json';

export async function obtenerDatosVisualizacion() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(datosSimulados);
    }, 500);
  });
}

export function procesarDatos(datos) {
  const registrosValidos = datos.filter((item) => item.precision !== null && item.registros > 0);

  const listaFormateada = registrosValidos.map((item) => ({
    id: item.id,
    etiqueta: item.modelo,
    valorPrecision: Number(item.precision.toFixed(1)),
    totalRegistros: Number(item.registros),
    estado: item.estado
  }));

  const totalModelos = listaFormateada.length;
  const sumaPrecision = listaFormateada.reduce((acum, item) => acum + item.valorPrecision, 0);
  const precisionPromedio = totalModelos > 0 ? (sumaPrecision / totalModelos).toFixed(1) : 0;
  const totalDatosAnalizados = listaFormateada.reduce((acum, item) => acum + item.totalRegistros, 0);

  return {
    lista: listaFormateada,
    metricas: {
      totalModelos,
      precisionPromedio: `${precisionPromedio}%`,
      totalDatosAnalizados: totalDatosAnalizados.toLocaleString('es-MX')
    }
  };
}
