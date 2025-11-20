// src/middleware/auth.ts
import type { MiddlewareHandler } from 'astro';
import { supabase, isEmailAuthorized } from '../utils/supabase';

export const onRequest: MiddlewareHandler = async ({ request, redirect, cookies, locals }) => {
  const url = new URL(request.url);
  
  // Rutas que requieren autenticación
  const protectedRoutes = ['/admin/dashboard', '/admin/reportes'];
  const isProtectedRoute = protectedRoutes.some(route => url.pathname.startsWith(route));

  if (isProtectedRoute) {
    // Obtener token de la cookie
    const accessToken = cookies.get('sb-access-token')?.value;
    const refreshToken = cookies.get('sb-refresh-token')?.value;

    if (!accessToken || !refreshToken) {
      return redirect('/admin/login');
    }

    // Verificar sesión con Supabase
    const { data: { user }, error } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });

    if (error || !user) {
      // Limpiar cookies
      cookies.delete('sb-access-token', { path: '/' });
      cookies.delete('sb-refresh-token', { path: '/' });
      return redirect('/admin/login');
    }

    // Verificar que el correo esté autorizado
    if (!isEmailAuthorized(user.email || '')) {
      return redirect('/admin/login?error=no-autorizado');
    }

    // Guardar usuario en locals para usarlo en las páginas
    locals.user = user;
  }

  // Continuar con la petición
  return undefined;
};