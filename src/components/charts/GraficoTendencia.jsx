import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

function GraficoTendencia({ datos, titulo = 'Tendencia de Temperatura Máxima (°C)' }) {
  const svgRef = useRef(null);
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, etiqueta: '', valor: '' });

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    if (!datos || !datos.labels || datos.labels.length === 0) {
      return;
    }

    const width = 520;
    const height = 260;
    const margin = { top: 20, right: 25, bottom: 45, left: 45 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .attr('viewBox', `0 0 ${width} ${height}`)
      .style('width', '100%')
      .style('height', 'auto')
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const puntos = datos.labels.map((label, i) => ({
      label,
      value: datos.values[i] ?? 0
    }));

    const x = d3.scaleBand()
      .domain(puntos.map((d) => d.label))
      .range([0, innerWidth])
      .padding(0.2);

    const maxVal = d3.max(puntos, (d) => d.value) || 40;
    const y = d3.scaleLinear()
      .domain([0, maxVal + 5])
      .nice()
      .range([innerHeight, 0]);

    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(x))
      .selectAll('text')
      .style('font-size', '11px')
      .style('color', '#475569');

    g.append('g')
      .call(d3.axisLeft(y).ticks(5))
      .selectAll('text')
      .style('font-size', '11px')
      .style('color', '#475569');

    const linea = d3.line()
      .x((d) => x(d.label) + x.bandwidth() / 2)
      .y((d) => y(d.value))
      .curve(d3.curveMonotoneX);

    const path = g.append('path')
      .datum(puntos)
      .attr('fill', 'none')
      .attr('stroke', '#2563eb')
      .attr('stroke-width', 3)
      .attr('d', linea);

    const totalLength = path.node().getTotalLength();
    path
      .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
      .attr('stroke-dashoffset', totalLength)
      .transition()
      .duration(600)
      .attr('stroke-dashoffset', 0);

    g.selectAll('.punto')
      .data(puntos)
      .enter()
      .append('circle')
      .attr('class', 'punto')
      .attr('cx', (d) => x(d.label) + x.bandwidth() / 2)
      .attr('cy', (d) => y(d.value))
      .attr('r', 6)
      .attr('fill', '#1d4ed8')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseenter', function (event, d) {
        d3.select(this).transition().duration(150).attr('r', 8);
        setTooltip({
          visible: true,
          x: event.offsetX,
          y: event.offsetY - 12,
          etiqueta: d.label,
          valor: `${d.value} °C`
        });
      })
      .on('mouseleave', function () {
        d3.select(this).transition().duration(150).attr('r', 6);
        setTooltip((prev) => ({ ...prev, visible: false }));
      });
  }, [datos]);

  return (
    <div style={{
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
      position: 'relative',
      fontFamily: 'sans-serif'
    }}>
      <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', color: '#0f172a' }}>
        {titulo}
      </h3>

      {(!datos || !datos.labels || datos.labels.length === 0) ? (
        <p style={{ color: '#64748b', fontSize: '14px', padding: '40px 0', textAlign: 'center' }}>
          No hay datos disponibles para graficar la tendencia con los filtros actuales.
        </p>
      ) : (
        <div style={{ position: 'relative' }}>
          <svg ref={svgRef} />
          {tooltip.visible && (
            <div style={{
              position: 'absolute',
              left: `${tooltip.x}px`,
              top: `${tooltip.y}px`,
              transform: 'translate(-50%, -100%)',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              padding: '6px 10px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '600',
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 8px rgba(0,0,0,0.15)'
            }}>
              {tooltip.etiqueta}: {tooltip.valor}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default GraficoTendencia;
