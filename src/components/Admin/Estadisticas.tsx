import React from 'react';

interface Estadisticas {
  total_animales: number;
  total_peso: number;
  peso_promedio: number;
  clientes_unicos: number;
}

interface Props {
  estadisticas: Estadisticas | null;
}

export default function EstadisticasComponent({ estadisticas }: Props) {
  if (!estadisticas) return null;

  return (
    <div style={{ 
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem',
      marginBottom: '1.5rem'
    }}>
      <div style={{ 
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '1.5rem',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}>
        <p style={{ 
          fontSize: '0.875rem',
          color: '#6B7280',
          margin: '0 0 0.5rem 0'
        }}>
          Total Animales
        </p>
        <p style={{ 
          fontSize: '2rem',
          fontWeight: '700',
          color: '#1F2937',
          margin: 0,
          fontFamily: "'Montserrat', sans-serif"
        }}>
          {estadisticas.total_animales.toLocaleString('es-CO')}
        </p>
      </div>

      <div style={{ 
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '1.5rem',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}>
        <p style={{ 
          fontSize: '0.875rem',
          color: '#6B7280',
          margin: '0 0 0.5rem 0'
        }}>
          Peso Total (kg)
        </p>
        <p style={{ 
          fontSize: '2rem',
          fontWeight: '700',
          color: '#1F2937',
          margin: 0,
          fontFamily: "'Montserrat', sans-serif"
        }}>
          {estadisticas.total_peso.toLocaleString('es-CO', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          })}
        </p>
      </div>

      <div style={{ 
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '1.5rem',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}>
        <p style={{ 
          fontSize: '0.875rem',
          color: '#6B7280',
          margin: '0 0 0.5rem 0'
        }}>
          Peso Promedio (kg)
        </p>
        <p style={{ 
          fontSize: '2rem',
          fontWeight: '700',
          color: '#1F2937',
          margin: 0,
          fontFamily: "'Montserrat', sans-serif"
        }}>
          {estadisticas.peso_promedio.toLocaleString('es-CO', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          })}
        </p>
      </div>

      <div style={{ 
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '1.5rem',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}>
        <p style={{ 
          fontSize: '0.875rem',
          color: '#6B7280',
          margin: '0 0 0.5rem 0'
        }}>
          Clientes Únicos
        </p>
        <p style={{ 
          fontSize: '2rem',
          fontWeight: '700',
          color: '#1F2937',
          margin: 0,
          fontFamily: "'Montserrat', sans-serif"
        }}>
          {estadisticas.clientes_unicos}
        </p>
      </div>
    </div>
  );
}