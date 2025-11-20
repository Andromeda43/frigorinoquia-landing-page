import React from 'react';
import type { FiltrosReporte } from '../../utils/supabase';

interface Props {
  filtros: FiltrosReporte;
  clientesDisponibles: Array<{ codigo_interno_cliente: string; nombre_cliente: string }>;
  onFiltroChange: (campo: string, valor: string) => void;
  onLimpiarFiltros: () => void;
}

export default function FiltrosComponent({ 
  filtros, 
  clientesDisponibles, 
  onFiltroChange, 
  onLimpiarFiltros 
}: Props) {
  return (
    <div className="no-print" style={{ 
      backgroundColor: 'white',
      borderRadius: '0.75rem',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ 
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <h2 style={{ 
          fontSize: '1.5rem',
          fontWeight: '700',
          color: '#1F2937',
          margin: 0,
          fontFamily: "'Montserrat', sans-serif"
        }}>
          Filtros de Búsqueda
        </h2>
        <button
          onClick={onLimpiarFiltros}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: 'transparent',
            color: '#6B7280',
            border: '1px solid #D1D5DB',
            borderRadius: '0.375rem',
            fontSize: '0.875rem',
            cursor: 'pointer',
            fontFamily: "'Montserrat', sans-serif"
          }}
        >
          Limpiar Filtros
        </button>
      </div>

      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem'
      }}>
        <div>
          <label style={{ 
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: '500',
            color: '#374151',
            marginBottom: '0.5rem'
          }}>
            Fecha Inicio
          </label>
          <input
            type="date"
            value={filtros.fecha_inicio || ''}
            onChange={(e) => onFiltroChange('fecha_inicio', e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #D1D5DB',
              borderRadius: '0.375rem',
              fontSize: '0.875rem'
            }}
          />
        </div>

        <div>
          <label style={{ 
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: '500',
            color: '#374151',
            marginBottom: '0.5rem'
          }}>
            Fecha Fin
          </label>
          <input
            type="date"
            value={filtros.fecha_fin || ''}
            onChange={(e) => onFiltroChange('fecha_fin', e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #D1D5DB',
              borderRadius: '0.375rem',
              fontSize: '0.875rem'
            }}
          />
        </div>

        <div>
          <label style={{ 
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: '500',
            color: '#374151',
            marginBottom: '0.5rem'
          }}>
            Código de Cliente
          </label>
          <select
            value={filtros.codigo_interno_cliente || ''}
            onChange={(e) => onFiltroChange('codigo_interno_cliente', e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #D1D5DB',
              borderRadius: '0.375rem',
              fontSize: '0.875rem'
            }}
          >
            <option value="">Todos los clientes</option>
            {clientesDisponibles.map(cliente => (
              <option key={cliente.codigo_interno_cliente} value={cliente.codigo_interno_cliente}>
                {cliente.codigo_interno_cliente} - {cliente.nombre_cliente}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}