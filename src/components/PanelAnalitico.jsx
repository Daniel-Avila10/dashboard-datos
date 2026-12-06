import TarjetaMetrica from './TarjetaMetrica';

const NOMBRES_CIUDADES = {
  puebla: 'Puebla, México',
  cdmx: 'Ciudad de México',
  monterrey: 'Monterrey, Nuevo León',
  guadalajara: 'Guadalajara, Jalisco'
};

function PanelAnalitico({ datos, cargando, error, filtros }) {
  const nombreCiudadActual = NOMBRES_CIUDADES[filtros.region] || (datos ? datos.ciudad : 'Cargando región...');

  return (
    <section style={{
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '10px',
      padding: '24px',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
      fontFamily: 'sans-serif'
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '20px', color: '#0f172a' }}>
          Análisis Climático Interactivo — {nombreCiudadActual}
        </h2>
        <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>
          {filtros.fecha ? `Mostrando datos filtrados para la fecha: ${filtros.fecha}` : 'Mostrando pronóstico completo de los próximos 7 días'}
        </p>
      </div>

      {cargando && (
        <div style={{
          padding: '16px',
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '8px',
          color: '#1d4ed8',
          fontWeight: '600',
          textAlign: 'center'
        }}>
          Actualizando métricas y gráficas según los filtros seleccionados...
        </div>
      )}

      {error && (
        <div style={{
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
        <div>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '24px' }}>
            <TarjetaMetrica titulo="Días Mostrados" valor={datos.resumen.totalDias} />
            <TarjetaMetrica titulo="Temp. Máxima Promedio" valor={datos.resumen.promedioTempMax} />
            <TarjetaMetrica titulo="Precipitación Acumulada" valor={datos.resumen.totalLluvia} />
          </div>

          {datos.dias.length === 0 ? (
            <div style={{ padding: '20px', backgroundColor: '#fef9c3', borderRadius: '8px', color: '#854d0e', fontWeight: '600' }}>
              No hay registros climáticos disponibles para la fecha seleccionada. Prueba seleccionando una fecha dentro de los próximos 7 días o limpia los filtros.
            </div>
          ) : (
            <>
              <div style={{ marginBottom: '24px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ margin: '0 0 14px 0', fontSize: '16px', color: '#1e293b' }}>
                  Gráfica Comparativa de Temperatura Máxima (°C)
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {datos.dias.map((dia) => (
                    <div key={dia.id} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ width: '95px', fontSize: '13px', fontWeight: '600', color: '#475569' }}>{dia.fecha}</span>
                      <div style={{ flex: 1, backgroundColor: '#e2e8f0', borderRadius: '6px', height: '22px', overflow: 'hidden' }}>
                        <div style={{
                          width: `${Math.min((dia.tempMax / 40) * 100, 100)}%`,
                          backgroundColor: '#2563eb',
                          height: '100%',
                          borderRadius: '6px',
                          transition: 'width 0.3s ease'
                        }} />
                      </div>
                      <span style={{ width: '55px', fontSize: '13px', fontWeight: '700', color: '#0f172a', textAlign: 'right' }}>
                        {dia.tempMax} °C
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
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
            </>
          )}
        </div>
      )}
    </section>
  );
}

export default PanelAnalitico;
