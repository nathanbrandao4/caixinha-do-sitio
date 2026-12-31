'use client'

import { getSaldoArrecadado } from '@/lib/saldo'
import { GASTOS } from '@/lib/gastos'

function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export default function GastosPage() {
  // Lista fixa vinda de lib/gastos.ts (sem Supabase), mais recente primeiro
  const gastos = [...GASTOS].sort((a, b) => b.created_at.localeCompare(a.created_at))

  const totalGastos = gastos.reduce((acc, g) => acc + g.amount, 0)
  const saldoRestante = getSaldoArrecadado() - totalGastos

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-white flex items-center gap-3">
        <span>💸</span>
        Gastos da Caixinha
      </h1>

      {/* Saldo que sobra */}
      <div className="relative bg-black/60 backdrop-blur-md rounded-3xl p-8 md:p-10 border-2 border-green-500/50 shadow-2xl @container">
        <div className="text-center">
          <p className="text-green-400/80 text-sm md:text-base uppercase tracking-widest mb-2">
            Saldo que sobra (depois dos gastos)
          </p>
          <div className="flex items-baseline justify-center gap-1 flex-wrap mb-4">
            <span
              className="text-white/50 font-semibold"
              style={{ fontSize: 'clamp(0.9rem, 5cqw, 2rem)' }}
            >
              R$
            </span>
            <span
              className="font-black text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              style={{ fontSize: 'clamp(1.6rem, 12cqw, 4.5rem)', lineHeight: 1 }}
            >
              {formatCurrency(saldoRestante)}
            </span>
          </div>
          <div className="flex justify-center gap-8 text-sm">
            <div>
              <p className="text-white/40 text-xs">ARRECADADO</p>
              <p className="text-white/80 font-semibold">
                R$ {formatCurrency(getSaldoArrecadado())}
              </p>
            </div>
            <div>
              <p className="text-white/40 text-xs">GASTO ATÉ AGORA</p>
              <p className="text-red-500 font-black text-2xl md:text-3xl">
                - R$ {formatCurrency(totalGastos)} 😥
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de gastos */}
      <div className="bg-gradient-to-br from-primary-900/80 to-primary-950/80 rounded-2xl border border-primary-700 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-700 to-primary-600 px-4 py-3">
          <h3 className="font-bold text-white flex items-center gap-2">
            <span className="text-xl">📋</span>
            TODOS OS GASTOS
          </h3>
        </div>

        {gastos.length === 0 ? (
          <div className="p-8 text-center">
            <span className="text-4xl mb-4 block">📭</span>
            <p className="text-white/60">Nenhum gasto lançado ainda.</p>
          </div>
        ) : (
          <ul className="divide-y divide-primary-800/50">
            {gastos.map((gasto) => (
              <li
                key={gasto.id}
                className="flex items-center gap-4 px-4 py-3 hover:bg-primary-800/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl bg-red-900/50">
                  💸
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{gasto.description}</p>
                  <p className="text-sm text-white/50">{formatDate(gasto.created_at)}</p>
                </div>
                <span className="font-mono font-semibold text-red-400">
                  - R$ {formatCurrency(gasto.amount)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
