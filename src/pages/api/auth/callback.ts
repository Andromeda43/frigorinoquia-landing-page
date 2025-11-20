// src/pages/api/auth/callback.ts
import type { APIRoute } from 'astro';
import { supabase, isEmailAuthorized } from '../../../utils/supabase';

export const GET: APIRoute = async ({ url, cookies, redirect }) => {
  const code = url.searchParams.get('code');

  if (code) {
    try {
      // Intercambiar código por sesión
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        console.error('Error al intercambiar código:', error);
        return redirect('/admin/login?error=auth-failed');
      }

      if (!data.session || !data.user) {
        return redirect('/admin/login?error=auth-failed');
      }

      // Verificar que el correo esté autorizado
      const email = data.user.email;
      if (!email || !isEmailAuthorized(email)) {
        // Cerrar sesión en Supabase
        await supabase.auth.signOut();
        return redirect('/admin/login?error=no-autorizado');
      }

      // Guardar tokens en cookies seguras
      cookies.set('sb-access-token', data.session.access_token, {
        path: '/',
        httpOnly: true,
        secure: import.meta.env.PROD, // Solo HTTPS en producción
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 días
      });

      cookies.set('sb-refresh-token', data.session.refresh_token, {
        path: '/',
        httpOnly: true,
        secure: import.meta.env.PROD,
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 30, // 30 días
      });

      // Redirigir al dashboard
      return redirect('/admin/dashboard');
    } catch (error) {
      console.error('Error en callback:', error);
      return redirect('/admin/login?error=auth-failed');
    }
  }

  return redirect('/admin/login');
};