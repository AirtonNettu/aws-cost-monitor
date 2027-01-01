import { afterEach, describe, expect, it, vi } from 'vitest'
import { createPublicDemoClient } from './client'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('demonstração pública', () => {
  it('mantém navegação, filtros e histórico simulados sem consultar a rede', async () => {
    vi.stubEnv('VITE_DATA_MODE', 'api')
    vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.invalid/api/v1')
    vi.stubEnv('VITE_MOCK_SCENARIO', 'error')
    const fetcher = vi.fn(() => {
      throw new Error('A demonstração não pode consultar a rede.')
    })
    vi.stubGlobal('fetch', fetcher)
    const client = createPublicDemoClient()
    expect(client.mode).toBe('mock')
    for (const days of [7, 30, 90] as const) {
      const snapshot = await client.getSnapshot({ days, tag: '' })
      expect(snapshot.source).toBe('mock')
      for (const tag of snapshot.available_filters.tags) {
        expect((await client.getSnapshot({ days, tag })).source).toBe('mock')
      }
    }
    const history = await client.getHistory()
    expect(history.runs.length).toBeGreaterThan(0)
    for (const run of history.runs) {
      expect((await client.getRun(run.id)).source).toBe('mock')
    }
    expect(fetcher).not.toHaveBeenCalled()
  })
})
