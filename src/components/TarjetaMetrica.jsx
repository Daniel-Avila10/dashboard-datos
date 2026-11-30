function TarjetaMetrica({ titulo, valor }) {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
      flex: '1',
      minWidth: '220px',
      fontFamily: 'sans-serif'
    }}>
      <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#64748b', fontWeight: '600' }}>
        {titulo}
      </p>
      <h2 style={{ margin: 0, fontSize: '28px', color: '#0f172a' }}>
        {valor}
      </h2>
    </div>
  );
}

export default TarjetaMetrica;
