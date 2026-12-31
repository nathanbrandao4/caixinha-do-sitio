// ========================================
// GASTOS DA CAIXINHA - EDITE AQUI PARA ATUALIZAR
// Lista fixa, sem Supabase e sem categoria. Usada pela aba /gastos.
// Para um gasto novo, adicione um item no array (id único, nome, valor e data).
// ========================================
export interface GastoFixo {
  id: string
  description: string
  amount: number
  created_at: string
}

export const GASTOS: GastoFixo[] = [
  {
    id: 'mg-supermercado',
    description: 'MG Supermercado',
    amount: 1012.12,
    created_at: '2026-12-31T12:00:00-03:00',
  },
  {
    id: 'mk-distribuidora',
    description: 'MK Distribuidora',
    amount: 151.0,
    created_at: '2026-12-31T12:00:00-03:00',
  },
  {
    id: 'economico-atacado-mercado',
    description: 'Econômico Atacado Mercado',
    amount: 1350.63,
    created_at: '2026-12-31T12:00:00-03:00',
  },
  {
    id: 'bebidas',
    description: 'Bebidas',
    amount: 754.24,
    created_at: '2026-12-31T12:00:00-03:00',
  },
]
