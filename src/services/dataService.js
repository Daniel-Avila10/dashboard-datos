import apiClient from './apiClient';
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

export async function obtenerSerieDeTiempo(latitud = 19.0414, longitud = -98.2063) {
  const respuesta = await apiClient.get('/forecast', {
    params: {
      latitude: latitud,
      longitude: longitud,
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
      timezone: 'auto'
    }
  });

  const payload = respuesta.data;

  const serieLimpia = payload.daily.time.map((fecha, index) => ({
    id: index + 1,
    fecha,
    tempMax: payload.daily.temperature_2m_max[index],
    tempMin: payload.daily.temperature_2m_min[index],
    precipitacion: payload.daily.precipitation_sum[index]
  }));

  const sumaMax = serieLimpia.reduce((acum, dia) => acum + dia.tempMax, 0);
  const promedioTempMax = (sumaMax / serieLimpia.length).toFixed(1);
  const totalLluvia = serieLimpia.reduce((acum, dia) => acum + dia.precipitacion, 0).toFixed(1);

  return {
    dias: serieLimpia,
    resumen: {
      totalDias: serieLimpia.length,
      promedioTempMax: `${promedioTempMax} °C`,
      totalLluvia: `${totalLluvia} mm`
    }
  };
}
