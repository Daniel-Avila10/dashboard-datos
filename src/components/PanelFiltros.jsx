function PanelFiltros({ filtros, setFiltros }) {
  function manejarCambioRegion(e) {
    setFiltros({
      ...filtros,
      region: e.target.value
    });
  }

  function manejarCambioFecha(e) {
    setFiltros({
      ...filtros,
      fecha: e.target.value
    });
  }

  function limpiarFiltros() {
    setFiltros({
      region: 'puebla',
      fecha: ''
    });
  }

  return (
    <div style={{
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
      fontFamily: 'sans-serif'
    }}>
      <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', color: '#0f172a' }}>
        Filtros de Análisis
      </h3>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '600', color: '#475569' }}>
          Región / Ciudad:
        </label>
        <select
          value={filtros.region}
          onChange={manejarCambioRegion}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            fontSize: '14px',
            color: '#1e293b'
          }}
        >
          <option value="puebla">Puebla, México</option>
          <option value="cdmx">Ciudad de México</option>
          <option value="monterrey">Monterrey, Nuevo León</option>
          <option value="guadalajara">Guadalajara, Jalisco</option>
        </select>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '600', color: '#475569' }}>
          Filtrar por Fecha:
        </label>
        <input
          type="date"
          value={filtros.fecha}
          onChange={manejarCambioFecha}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            fontSize: '14px',
            color: '#1e293b'
          }}
        />
      </div>

      <button
        onClick={limpiarFiltros}
        style={{
          width: '100%',
          backgroundColor: '#f1f5f9',
          color: '#334155',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          padding: '10px',
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer'
        }}
      >
        Restablecer Filtros
      </button>
    </div>
  );
}

export default PanelFiltros;
