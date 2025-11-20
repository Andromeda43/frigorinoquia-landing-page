import React from 'react';
import type { ResumenBeneficio } from '../../utils/supabase';

interface Props {
  resumen: ResumenBeneficio[];
}

const thStyle: React.CSSProperties = {
  padding: '0.75rem 1rem',
  textAlign: 'left',
  fontSize: '0.75rem',
  fontWeight: '600',
  color: '#6B7280',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  fontFamily: "'Montserrat', sans-serif"
};

const tdStyle: React.CSSProperties = {
  padding: '1rem',
  fontSize: '0.875rem',
  color: '#1F2937'
};

export default function TablaResumen({ resumen }: Props) {
  if (resumen.length === 0) {
    return (
      <div style={{ 
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '3rem',
        textAlign: 'center',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}>
        <svg style={{ 
          width: '64px',
          height: '64px',
          color: '#D1D5DB',
          margin: '0 auto 1rem'
        }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 style={{ 
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#1F2937',
          marginBottom: '0.5rem',
          fontFamily: "'Montserrat', sans-serif"
        }}>
          No se encontraron reportes
        </h3>
        <p style={{ color: '#6B7280' }}>
          No hay datos que coincidan con los filtros seleccionados
        </p>
      </div>
    );
  }

  return (
    <div style={{ 
      backgroundColor: 'white',
      borderRadius: '0.75rem',
      overflow: 'hidden',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ 
          width: '100%',
          borderCollapse: 'collapse'
        }}>
          <thead style={{ backgroundColor: '#F9FAFB' }}>
            <tr>
              <th style={thStyle}>Código Cliente</th>
              <th style={thStyle}>Nombre Cliente</th>
              <th style={thStyle}>Cantidad Animales</th>
              <th style={thStyle}>Peso Total (kg)</th>
              <th style={thStyle}>Peso Promedio (kg)</th>
            </tr>
          </thead>
          <tbody>
            {resumen.map((item, index) => (
              <tr key={item.codigo_interno_cliente} style={{ 
                borderBottom: index < resumen.length - 1 ? '1px solid #E5E7EB' : 'none'
              }}>
                <td style={tdStyle}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: '500',
                    backgroundColor: '#DBEAFE',
                    color: '#1E40AF'
                  }}>
                    {item.codigo_interno_cliente}
                  </span>
                </td>
                <td style={tdStyle}>{item.nombre_cliente}</td>
                <td style={tdStyle}>
                  <strong style={{ fontSize: '1.125rem', color: '#1E3A8A' }}>
                    {item.cantidad_animales}
                  </strong>
                </td>
                <td style={tdStyle}>
                  {item.peso_total.toLocaleString('es-CO', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </td>
                <td style={tdStyle}>
                  {item.peso_promedio.toLocaleString('es-CO', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}