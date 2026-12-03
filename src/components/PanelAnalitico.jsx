import { useState } from 'react';
import TarjetaMetrica from './TarjetaMetrica';
import { obtenerSerieDeTiempo } from '../services/dataService';

function PanelAnalitico() {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  async function consultarApi() {
    setCargando(true);
    setError(null);

    try {
      const resultado = await obtenerSerieDeTiempo();
      setDatos(resultado);
    } catch (err) {
      setError('Error al conectar con la API de ciencia de datos: ' + (err.message || 'Fallo de red'));
    } finally {
      setCargando(false);
    }
  }

  return (
    <section style={{
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '10px',
      padding: '24px',
      marginTop: '30px',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
      fontFamily: 'sans-serif'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '20px', color: '#0f172a' }}>
            Análisis Climático en Tiempo Real (Open-Meteo API)
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>
            Serie de tiempo meteorológica para Puebla, México
          </p>
        </div>

        <button
          onClick={consultarApi}
          disabled={cargando}
          style={{
            backgroundColor: cargando ? '#94a3b8' : '#2563eb',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 20px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: cargando ? 'not-allowed' : 'pointer'
          }}
        >
          {cargando ? 'Analizando datos...' : 'Consultar API de Datos'}
        </button>
      </div>

      {cargando && (
        <div style={{
          marginTop: '20px',
          padding: '16px',
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '8px',
          color: '#1d4ed8',
          fontWeight: '600',
          textAlign: 'center'
        }}>
          Analizando datos... Conectando con el servidor externo
        </div>
      )}

      {error && (
        <div style={{
          marginTop: '20px',
          padding: '16px',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          color: '#dc2626',
          fontWeight: '600'
        }}>
          {error}
        </div>
      )}

      {datos && !cargando && (
        <div style={{ marginTop: '24px' }}>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <TarjetaMetrica titulo="Días Analizados" valor={datos.resumen.totalDias} />
            <TarjetaMetrica titulo="Temp. Máxima Promedio" valor={datos.resumen.promedioTempMax} />
            <TarjetaMetrica titulo="Precipitación Acumulada" valor={datos.resumen.totalLluvia} />
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', marginTop: '20px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
                <th style={{ padding: '12px' }}>Fecha</th>
                <th style={{ padding: '12px' }}>Temp. Máxima (°C)</th>
                <th style={{ padding: '12px' }}>Temp. Mínima (°C)</th>
                <th style={{ padding: '12px' }}>Precipitación (mm)</th>
              </tr>
            </thead>
            <tbody>
              {datos.dias.map((dia) => (
                <tr key={dia.id} style={{ borderBottom: '1px solid #f1f5f9', color: '#334155' }}>
                  <td style={{ padding: '12px', fontWeight: '600' }}>{dia.fecha}</td>
                  <td style={{ padding: '12px' }}>{dia.tempMax} °C</td>
                  <td style={{ padding: '12px' }}>{dia.tempMin} °C</td>
                  <td style={{ padding: '12px' }}>{dia.precipitacion} mm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default PanelAnalitico;
