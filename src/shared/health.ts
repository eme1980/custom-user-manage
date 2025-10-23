export type Health = {
  status: 'ok' | 'error'
  timestamp: string
  uptime?: number | undefined
  message?: string
}

/**
 * Devuelve un objeto de estado simple para comprobar arranque/tooling.
 * Si `detail` es true, incluye `uptime` en segundos.
 */
export function getHealth(detail = false): Health {
  const now = new Date()
  const base: Health = {
    status: 'ok',
    timestamp: now.toISOString(),
  }

  if (detail) {
    // process.uptime está disponible en Node; si no, queda undefined
    const uptime = typeof process !== 'undefined' && typeof process.uptime === 'function'
      ? Math.floor(process.uptime())
      : undefined

    return Object.assign({}, base, { uptime }) as Health
  }


  return base
}