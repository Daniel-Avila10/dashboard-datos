function TablaDatos({ datos }) {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
      marginTop: '24px',
      fontFamily: 'sans-serif',
      overflowX: 'auto'
    }}>
      <h3 style={{ margin: '0 0 16px 0', color: '#1e293b', fontSize: '18px' }}>
        Resultados de Modelos Analíticos
      </h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0', color: '#475569' }}>
            <th style={{ padding: '12px' }}>ID</th>
            <th style={{ padding: '12px' }}>Modelo</th>
            <th style={{ padding: '12px' }}>Precisión (%)</th>
            <th style={{ padding: '12px' }}>Registros Procesados</th>
            <th style={{ padding: '12px' }}>Estado</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((fila) => (
            <tr key={fila.id} style={{ borderBottom: '1px solid #f1f5f9', color: '#334155' }}>
              <td style={{ padding: '12px' }}>{fila.id}</td>
              <td style={{ padding: '12px', fontWeight: '600' }}>{fila.etiqueta}</td>
              <td style={{ padding: '12px' }}>{fila.valorPrecision}%</td>
              <td style={{ padding: '12px' }}>{fila.totalRegistros.toLocaleString('es-MX')}</td>
              <td style={{ padding: '12px' }}>
                <span style={{
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600',
                  backgroundColor: fila.estado === 'Activo' ? '#dcfce7' : '#fef9c3',
                  color: fila.estado === 'Activo' ? '#166534' : '#854d0e'
                }}>
                  {fila.estado}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaDatos;
