// src/utils/supabase.ts
import { createClient } from '@supabase/supabase-js';

// Variables de entorno - Configurar en .env
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Faltan las variables de entorno de Supabase');
}

// Cliente de Supabase para el cliente
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Lista de correos autorizados - Mover a variable de entorno en producción
const AUTHORIZED_EMAILS = [
  'admin@frigorinoquia.com',
  'gerencia@frigorinoquia.com',
  'reportes@frigorinoquia.com',
  // Añadir más correos según necesites
];

// Verificar si un correo está autorizado
export function isEmailAuthorized(email: string): boolean {
  // Opción 1: Lista específica de correos
  if (AUTHORIZED_EMAILS.includes(email.toLowerCase())) {
    return true;
  }
  
  // Opción 2: Dominio específico (descomenta si prefieres esta opción)
  // return email.endsWith('@frigorinoquia.com');
  
  return false;
}

// Tipos basados en la vista real: detailed_cow_info_with_checkpoints_looker_report
export interface DetalleBeneficio {
  consecutive_animal: string;
  peso: number;
  tipo_sacrificio: string;
  categoria_animal: string;
  fecha_beneficio: string;
  id_cliente: string;
  codigo_interno_cliente: string;
  nombre_cliente: string;
  direccion_cliente: string;
  ciudad_cliente: string;
  telefono_cliente: string;
  numero_guia: string;
  fecha_expedicion: string;
  fecha_movilizacion: string;
  id_transportista: string;
  nombre_transportista: string;
  id_predio: string;
  nombre_predio: string;
  ciudad_predio: string;
  departamento_predio: string;
  transporte: string;
  fecha_hora_inicio_proceso: string;
  comentarios_inicio_proceso: string;
  fecha_hora_examen_antemortem: string;
  estado_examen_antemortem: string;
  comentarios_examen_antemortem: string;
  fecha_hora_fin_proceso: string;
  peso_final_proceso: number;
  comentarios_fin_proceso: string;
  fecha_hora_despacho: string;
  peso_antes_despacho: number;
  temperatura_registrada: number;
  comentarios_despacho: string;
  organo_examinado: string;
  cantidad_asociada_organo: number;
  razon_dictamen: string;
  dictamen_canal_vaca: string;
  fecha_recepcion: string;
  nombre_propietario_predio: string;
  tipo_predio: string;
  id_propietario_predio: string;
}

export interface FiltrosReporte {
  fecha_inicio?: string;
  fecha_fin?: string;
  codigo_interno_cliente?: string;
}

export interface ResumenBeneficio {
  codigo_interno_cliente: string;
  nombre_cliente: string;
  cantidad_animales: number;
  peso_total: number;
  peso_promedio: number;
}

// Función para obtener reporte básico: cantidad de animales por código de cliente
export async function obtenerReporteBasico(filtros: FiltrosReporte = {}) {
  try {
    let query = supabase
      .from('detailed_cow_info_with_checkpoints_looker_report')
      .select('*')
      .order('fecha_beneficio', { ascending: false });

    // Aplicar filtros
    if (filtros.fecha_inicio) {
      query = query.gte('fecha_beneficio', filtros.fecha_inicio);
    }
    if (filtros.fecha_fin) {
      query = query.lte('fecha_beneficio', filtros.fecha_fin);
    }
    if (filtros.codigo_interno_cliente) {
      query = query.eq('codigo_interno_cliente', filtros.codigo_interno_cliente);
    }

    const { data, error } = await query;

    if (error) throw error;
    return { data: data as DetalleBeneficio[], error: null };
  } catch (error) {
    console.error('Error al obtener reporte básico:', error);
    return { data: null, error };
  }
}

// Función para obtener resumen agrupado por cliente
export async function obtenerResumenPorCliente(filtros: FiltrosReporte = {}) {
  try {
    const { data, error } = await obtenerReporteBasico(filtros);
    
    if (error || !data) {
      return { data: null, error };
    }

    // Agrupar por código interno de cliente
    const resumen: Record<string, ResumenBeneficio> = {};
    
    data.forEach(item => {
      const codigo = item.codigo_interno_cliente;
      
      if (!resumen[codigo]) {
        resumen[codigo] = {
          codigo_interno_cliente: codigo,
          nombre_cliente: item.nombre_cliente,
          cantidad_animales: 0,
          peso_total: 0,
          peso_promedio: 0
        };
      }
      
      resumen[codigo].cantidad_animales += 1;
      resumen[codigo].peso_total += item.peso || 0;
    });

    // Calcular peso promedio
    Object.values(resumen).forEach(item => {
      item.peso_promedio = item.cantidad_animales > 0 
        ? item.peso_total / item.cantidad_animales 
        : 0;
    });

    return { 
      data: Object.values(resumen).sort((a, b) => b.cantidad_animales - a.cantidad_animales), 
      error: null 
    };
  } catch (error) {
    console.error('Error al obtener resumen por cliente:', error);
    return { data: null, error };
  }
}

// Función para obtener lista de códigos de clientes (para el filtro)
export async function obtenerCodigosClientes() {
  try {
    const { data, error } = await supabase
      .from('detailed_cow_info_with_checkpoints_looker_report')
      .select('codigo_interno_cliente, nombre_cliente')
      .order('nombre_cliente', { ascending: true });

    if (error) throw error;

    // Eliminar duplicados
    const clientesUnicos = Array.from(
      new Map(
        data.map(item => [item.codigo_interno_cliente, item])
      ).values()
    );

    return { data: clientesUnicos, error: null };
  } catch (error) {
    console.error('Error al obtener códigos de clientes:', error);
    return { data: null, error };
  }
}

// Función para generar estadísticas generales
export async function obtenerEstadisticas(fecha_inicio?: string, fecha_fin?: string) {
  try {
    const filtros: FiltrosReporte = {};
    if (fecha_inicio) filtros.fecha_inicio = fecha_inicio;
    if (fecha_fin) filtros.fecha_fin = fecha_fin;

    const { data, error } = await obtenerReporteBasico(filtros);

    if (error || !data) throw error;

    // Calcular estadísticas
    const estadisticas = {
      total_animales: data.length,
      total_peso: data.reduce((acc, item) => acc + (item.peso || 0), 0),
      peso_promedio: data.length > 0 
        ? data.reduce((acc, item) => acc + (item.peso || 0), 0) / data.length 
        : 0,
      clientes_unicos: new Set(data.map(item => item.codigo_interno_cliente)).size
    };

    return { data: estadisticas, error: null };
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    return { data: null, error };
  }
}