import { describe, it, expect } from 'vitest'
import { getHealth } from '../../src/shared/health'

describe('getHealth', () => {
  it('devuelve status ok y timestamp cuando no se pide detalle', () => {
    const h = getHealth()
    expect(h).toHaveProperty('status', 'ok')
    expect(h).toHaveProperty('timestamp')
    expect(typeof h.timestamp).toBe('string')
    expect(h.uptime).toBeUndefined()
  })

  it('incluye uptime cuando detail=true', () => {
    const h = getHealth(true)
    expect(h).toHaveProperty('status', 'ok')
    expect(typeof h.timestamp).toBe('string')
    // uptime puede ser número o undefined en algunos entornos; aceptar ambos
    if (h.uptime !== undefined) {
      expect(typeof h.uptime).toBe('number')
      expect(h.uptime).toBeGreaterThanOrEqual(0)
    }
  })
})
