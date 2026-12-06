import apiClient from './apiClient';
import datosSimulados from './datosSimulados.json';

const COORDENADAS_REGIONES = {
  puebla: { nombre: 'Puebla, México', lat: 19.0414, lon: -98.2063 },
  cdmx: { nombre: 'Ciudad de México', lat: 19.4326, lon: -99.1332 },
  monterrey: { nombre: 'Monterrey, Nuevo León', lat: 25.6866, lon: -100.3161 },
  guadalajara: { nombre: 'Guadalajara, Jalisco', lat: 20.6597, lon: -103.3496 }
};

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

export async function obtenerSerieDeTiempo(filtros = { region: 'puebla', fecha: '' }) {
  const regionInfo = COORDENADAS_REGIONES[filtros.region] || COORDENADAS_REGIONES.puebla;

  const respuesta = await apiClient.get('/forecast', {
    params: {
      latitude: regionInfo.lat,
      longitude: regionInfo.lon,
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
      timezone: 'auto'
    }
  });

  const payload = respuesta.data;

  let serieLimpia = payload.daily.time.map((fecha, index) => ({
    id: index + 1,
    fecha,
    tempMax: payload.daily.temperature_2m_max[index],
    tempMin: payload.daily.temperature_2m_min[index],
    precipitacion: payload.daily.precipitation_sum[index]
  }));

  if (filtros.fecha) {
    serieLimpia = serieLimpia.filter((dia) => dia.fecha === filtros.fecha);
  }

  const sumaMax = serieLimpia.reduce((acum, dia) => acum + dia.tempMax, 0);
  const promedioTempMax = serieLimpia.length > 0 ? (sumaMax / serieLimpia.length).toFixed(1) : '0.0';
  const totalLluvia = serieLimpia.reduce((acum, dia) => acum + dia.precipitacion, 0).toFixed(1);

  return {
    ciudad: regionInfo.nombre,
    dias: serieLimpia,
    resumen: {
      totalDias: serieLimpia.length,
      promedioTempMax: `${promedioTempMax} °C`,
      totalLluvia: `${totalLluvia} mm`
    }
  };
}

export function formatearParaGrafico(datosCrudos, campoValor = 'tempMax') {
  if (!Array.isArray(datosCrudos) || datosCrudos.length === 0) {
    return {
      labels: [],
      values: []
    };
  }

  const labels = datosCrudos.map((item) => item.fecha || item.etiqueta || '');
  const values = datosCrudos.map((item) => Number(item[campoValor] ?? 0));

  return {
    labels,
    values
  };
}
