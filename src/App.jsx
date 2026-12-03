import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import DashboardLayout from './components/DashboardLayout';
import PanelFiltros from './components/PanelFiltros';
import TarjetaMetrica from './components/TarjetaMetrica';
import TablaDatos from './components/TablaDatos';
import PanelAnalitico from './components/PanelAnalitico';
import { obtenerDatosVisualizacion, procesarDatos, obtenerSerieDeTiempo } from './services/dataService';

function App() {
  const [filtros, setFiltros] = useState({
    region: 'puebla',
    fecha: ''
  });

  const [datosProcesados, setDatosProcesados] = useState({
    lista: [],
    metricas: {
      totalModelos: 0,
      precisionPromedio: '0%',
      totalDatosAnalizados: '0'
    }
  });

  const [datosApi, setDatosApi] = useState(null);
  const [cargandoApi, setCargandoApi] = useState(false);
  const [errorApi, setErrorApi] = useState(null);

  useEffect(() => {
    async function cargarModelos() {
      const datosCrudos = await obtenerDatosVisualizacion();
      const datosListos = procesarDatos(datosCrudos);
      setDatosProcesados(datosListos);
    }

    cargarModelos();
  }, []);

  useEffect(() => {
    async function actualizarPorFiltros() {
      setCargandoApi(true);
      setErrorApi(null);

      try {
        const resultado = await obtenerSerieDeTiempo(filtros);
        setDatosApi(resultado);
      } catch (err) {
        setErrorApi('Error al actualizar datos con los filtros: ' + (err.message || 'Fallo de conexión'));
      } finally {
        setCargandoApi(false);
      }
    }

    actualizarPorFiltros();
  }, [filtros]);

  return (
    <DashboardLayout
      barraSuperior={<Navbar />}
      barraLateral={<PanelFiltros filtros={filtros} setFiltros={setFiltros} />}
    >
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

      <PanelAnalitico 
        datos={datosApi} 
        cargando={cargandoApi} 
        error={errorApi} 
        filtros={filtros} 
      />

      <TablaDatos datos={datosProcesados.lista} />
    </DashboardLayout>
  );
}

export default App;
