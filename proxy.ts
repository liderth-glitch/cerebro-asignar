import { NextResponse, type NextRequest } from 'next/server'
import { actualizarSesion } from '@/lib/supabase/middleware'

/** Dirección oficial de Cerebro desde 2026-11-30. */
const DOMINIO = 'cerebro.ecoasignar.com'

/**
 * Direcciones anteriores que se mandan a la oficial con la misma ruta, para que
 * los enlaces guardados sigan sirviendo. Los archivos de `_next/static` quedan
 * fuera del `matcher`, así que una pestaña vieja abierta sigue cargando sus piezas.
 */
const DOMINIOS_ANTERIORES = new Set(['cerebro-asignar.vercel.app'])

export async function proxy(request: NextRequest) {
  const host = request.headers.get('host')?.split(':')[0] ?? ''
  if (DOMINIOS_ANTERIORES.has(host)) {
    const url = request.nextUrl.clone()
    url.protocol = 'https:'
    url.host = DOMINIO
    url.port = ''
    return NextResponse.redirect(url, 308)
  }
  return await actualizarSesion(request)
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
