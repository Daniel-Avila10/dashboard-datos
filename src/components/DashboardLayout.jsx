function DashboardLayout({ barraSuperior, barraLateral, children }) {
  return (
    <div style={{ backgroundColor: '#f1f5f9', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <style>{`
        .dashboard-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 24px;
          max-width: 1300px;
          margin: 0 auto;
          padding: 24px 20px;
          align-items: start;
        }
        .dashboard-main {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {barraSuperior}

      <div className="dashboard-grid">
        <aside>{barraLateral}</aside>
        <main className="dashboard-main">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
