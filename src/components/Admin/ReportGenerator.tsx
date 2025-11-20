import { useState, useEffect } from 'react';
import { 
  obtenerReporteBasico, 
  obtenerResumenPorCliente,
  obtenerCodigosClientes,
  obtenerEstadisticas,
  type FiltrosReporte, 
  type DetalleBeneficio,
  type ResumenBeneficio 
} from '../../utils/supabase';
import FiltrosComponent from './Filtros';
import EstadisticasComponent from './Estadisticas';
import TablaResumen from './TablaResumen';
import TablaDetalle from './TablaDetalle';

interface Props {
  periodo?: string;
}

export default function ReportGenerator({ periodo }: Props) {
  const [resumen, setResumen] = useState<ResumenBeneficio[]>([]);
  const [detalles, setDetalles] = useState<DetalleBeneficio[]>([]);
  const [clientesDisponibles, setClientesDisponibles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filtros, setFiltros] = useState<FiltrosReporte>({});
  const [estadisticas, setEstadisticas] = useState<any>(null);
  const [mostrarDetalle, setMostrarDetalle] = useState(false);

  // Configurar fechas iniciales según el período
  useEffect(() => {
    const now = new Date();
    let fechaInicio: string | undefined;
    let fechaFin: string | undefined;

    switch (periodo) {
      case 'hoy':
        fechaInicio = now.toISOString().split('T')[0];
        fechaFin = fechaInicio;
        break;
      case 'mes':
        fechaInicio = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
        fechaFin = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
        break;
      case 'semana':
        const primerDiaSemana = new Date(now.setDate(now.getDate() - now.getDay()));
        fechaInicio = primerDiaSemana.toISOString().split('T')[0];
        fechaFin = new Date().toISOString().split('T')[0];
        break;
    }

    if (fechaInicio || fechaFin) {
      setFiltros({ fecha_inicio: fechaInicio, fecha_fin: fechaFin });
    }
  }, [periodo]);

  // Cargar clientes disponibles al montar
  useEffect(() => {
    cargarClientes();
  }, []);

  // Cargar reportes cuando cambien los filtros
  useEffect(() => {
    cargarReportes();
  }, [filtros]);

  const cargarClientes = async () => {
    const { data, error } = await obtenerCodigosClientes();
    if (!error && data) {
      setClientesDisponibles(data);
    }
  };

  const cargarReportes = async () => {
    try {
      setLoading(true);
      setError(null);

      // Obtener resumen agrupado
      const { data: resumenData, error: resumenError } = await obtenerResumenPorCliente(filtros);
      
      if (resumenError) throw resumenError;
      
      setResumen(resumenData || []);

      // Obtener detalles completos
      const { data: detallesData, error: detallesError } = await obtenerReporteBasico(filtros);
      
      if (detallesError) throw detallesError;
      
      setDetalles(detallesData || []);

      // Obtener estadísticas
      const { data: statsData, error: statsError } = await obtenerEstadisticas(
        filtros.fecha_inicio,
        filtros.fecha_fin
      );

      if (statsError) throw statsError;
      
      setEstadisticas(statsData);

    } catch (err) {
      console.error('Error al cargar reportes:', err);
      setError('Error al cargar los reportes. Por favor intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleFiltroChange = (campo: string, valor: string) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor || undefined
    }));
  };

  const limpiarFiltros = () => {
    setFiltros({});
  };

  const exportarCSV = () => {
    if (mostrarDetalle && detalles.length === 0) {
      alert('No hay datos para exportar');
      return;
    }
    if (!mostrarDetalle && resumen.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    let csvContent: string;

    if (mostrarDetalle) {
      // CSV detallado
      const headers = [
        'Consecutivo', 'Fecha Beneficio', 'Cliente', 'Código Cliente', 
        'Peso (kg)', 'Categoría', 'Guía', 'Predio', 'Ciudad'
      ];
      const rows = detalles.map(d => [
        d.consecutive_animal,
        new Date(d.fecha_beneficio).toLocaleDateString('es-CO'),
        d.nombre_cliente,
        d.codigo_interno_cliente,
        d.peso,
        d.categoria_animal,
        d.numero_guia,
        d.nombre_predio,
        d.ciudad_predio
      ]);
      csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    } else {
      // CSV resumen
      const headers = ['Código Cliente', 'Nombre Cliente', 'Cantidad Animales', 'Peso Total (kg)', 'Peso Promedio (kg)'];
      const rows = resumen.map(r => [
        r.codigo_interno_cliente,
        r.nombre_cliente,
        r.cantidad_animales,
        r.peso_total.toFixed(2),
        r.peso_promedio.toFixed(2)
      ]);
      csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    }

    // Descargar archivo
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `reporte-beneficios-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const imprimirReporte = () => {
    window.print();
  };

  if (loading && resumen.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <div style={{ 
          display: 'inline-block',
          width: '50px',
          height: '50px',
          border: '4px solid #E5E7EB',
          borderTopColor: '#1E3A8A',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ marginTop: '1rem', color: '#6B7280' }}>Cargando reportes...</p>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div>
      {/* Filtros */}
      <FiltrosComponent
        filtros={filtros}
        clientesDisponibles={clientesDisponibles}
        onFiltroChange={handleFiltroChange}
        onLimpiarFiltros={limpiarFiltros}
      />

      {/* Estadísticas */}
      <EstadisticasComponent estadisticas={estadisticas} />

      {/* Acciones */}
      <div className="no-print" style={{ 
        display: 'flex',
        gap: '1rem',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        <button
          onClick={exportarCSV}
          disabled={resumen.length === 0}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#15803D',
            color: 'white',
            border: 'none',
            borderRadius: '0.375rem',
            fontSize: '0.875rem',
            fontWeight: '500',
            cursor: resumen.length === 0 ? 'not-allowed' : 'pointer',
            opacity: resumen.length === 0 ? 0.5 : 1,
            fontFamily: "'Montserrat', sans-serif",
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <svg style={{ width: '16px', height: '16px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Exportar CSV
        </button>

        <button
          onClick={imprimirReporte}
          disabled={resumen.length === 0}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#1E3A8A',
            color: 'white',
            border: 'none',
            borderRadius: '0.375rem',
            fontSize: '0.875rem',
            fontWeight: '500',
            cursor: resumen.length === 0 ? 'not-allowed' : 'pointer',
            opacity: resumen.length === 0 ? 0.5 : 1,
            fontFamily: "'Montserrat', sans-serif",
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <svg style={{ width: '16px', height: '16px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Imprimir
        </button>

        <button
          onClick={() => setMostrarDetalle(!mostrarDetalle)}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: mostrarDetalle ? '#DC2626' : '#6B7280',
            color: 'white',
            border: 'none',
            borderRadius: '0.375rem',
            fontSize: '0.875rem',
            fontWeight: '500',
            cursor: 'pointer',
            fontFamily: "'Montserrat', sans-serif"
          }}
        >
          {mostrarDetalle ? 'Ver Resumen' : 'Ver Detalle'}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div style={{ 
          backgroundColor: '#FEE2E2',
          border: '1px solid #FCA5A5',
          borderRadius: '0.5rem',
          padding: '1rem',
          marginBottom: '1rem'
        }}>
          <p style={{ color: '#991B1B', margin: 0 }}>{error}</p>
        </div>
      )}

      {/* Tabla */}
      {mostrarDetalle ? (
        <TablaDetalle detalles={detalles} />
      ) : (
        <TablaResumen resumen={resumen} />
      )}

      {/* Estilos para impresión */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}