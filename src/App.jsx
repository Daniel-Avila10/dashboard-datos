import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TarjetaMetrica from './components/TarjetaMetrica';
import TablaDatos from './components/TablaDatos';
import PanelAnalitico from './components/PanelAnalitico';
import { obtenerDatosVisualizacion, procesarDatos } from './services/dataService';

function App() {
  const [datosProcesados, setDatosProcesados] = useState({
    lista: [],
    metricas: {
      totalModelos: 0,
      precisionPromedio: '0%',
      totalDatosAnalizados: '0'
    }
  });

  useEffect(() => {
    async function cargarInformacion() {
      const datosCrudos = await obtenerDatosVisualizacion();
      const datosListos = procesarDatos(datosCrudos);
      setDatosProcesados(datosListos);
    }

    cargarInformacion();
  }, []);

  return (
    <div style={{ backgroundColor: '#f1f5f9', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '30px 20px' }}>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <TarjetaMetrica 
            titulo="Modelos Evaluados" 
            valor={datosProcesados.metricas.totalModelos} 
          />
          <TarjetaMetrica 
            titulo="Precisión Promedio" 
            valor={datosProcesados.metricas.precisionPromedio} 
          />
          <TarjetaMetrica 
            titulo="Registros Analizados" 
            valor={datosProcesados.metricas.totalDatosAnalizados} 
          />
        </div>

        <TablaDatos datos={datosProcesados.lista} />

        <PanelAnalitico />
      </main>
    </div>
  );
}

export default App;
