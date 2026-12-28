export type TransactionType = 'entrada' | 'saida'

export interface Transaction {
  id: string
  type: TransactionType
  person: string | null
  description: string | null
  categoria: string | null
  amount: number
  created_at: string
}

export const CATEGORIAS_GASTO = [
  'Hospedagem',
  'Transporte',
  'Alimentação',
  'Passeio/Lazer',
  'Bebidas',
  'Outros',
] as const

export interface Suggestion {
  id: string
  name: string
  suggestion: string
  created_at: string
}

export interface ContributorTotal {
  name: string
  total: number
}

export const PARTICIPANTS = [
  'MARCELO',
  'ELIANE',
  'BERNARDO',
  'YANDRA',
  'NATHAN',
  'MARIA',
  'JOSÉ',
] as const

export type Participant = (typeof PARTICIPANTS)[number]

export const META = 5000
export const META_DATE = 'Dezembro 2026'
