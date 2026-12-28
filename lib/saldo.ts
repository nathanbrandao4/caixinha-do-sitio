import { ContributorTotal } from '@/types'

// ========================================
// VALORES ARRECADADOS - EDITE AQUI PARA ATUALIZAR
// Fonte única: usada pelo dashboard (app/page.tsx) e pela aba de Gastos
// (app/gastos/page.tsx), pra saldo nunca ficar fora de sincronia entre as duas.
// ========================================
export const CONTRIBUICOES: ContributorTotal[] = [
  { name: 'NATHAN', total: 710 },
  { name: 'ELIANE', total: 554 },
  { name: 'BERNARDO', total: 600 },
  { name: 'MARCELO', total: 1000 },
  { name: 'JOSÉ', total: 500 },
  { name: 'YANDRA', total: 450 },
  { name: 'MARIA', total: 502 },
]

// Rendimento CDI acumulado
export const RENDIMENTO_CDI = 276.21
// ========================================

export function getSaldoArrecadado(): number {
  const contribuicoes = CONTRIBUICOES.reduce((acc, c) => acc + c.total, 0)
  return contribuicoes + RENDIMENTO_CDI
}
