import { createMockClient } from '../mocks/adapter'

/** Demonstração pública: cenário fixo, sem API, credenciais ou coleta AWS. */
export function createPublicDemoClient() {
  return createMockClient('success', 0)
}
