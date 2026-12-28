'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { getSaldoArrecadado } from '@/lib/saldo'
import { Transaction, CATEGORIAS_GASTO } from '@/types'

const MANAGER_PASSWORD = '111022203330'

const CATEGORIA_EMOJI: Record<string, string> = {
  Hospedagem: '🏠',
  Transporte: '🚗',
  Alimentação: '🍖',
  'Passeio/Lazer': '🎉',
  Bebidas: '🍹',
  Outros: '📦',
}

function emojiDe(categoria: string | null): string {
  return CATEGORIA_EMOJI[categoria ?? ''] ?? '📦'
}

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
  const [gastos, setGastos] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  // Área do gerente
  const [gerenteAberto, setGerenteAberto] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [senha, setSenha] = useState('')
  const [senhaErro, setSenhaErro] = useState('')

  // Formulário de novo gasto
  const [categoria, setCategoria] = useState<string>(CATEGORIAS_GASTO[0])
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [data, setData] = useState(new Date().toISOString().split('T')[0])
  const [salvando, setSalvando] = useState(false)
  const [formErro, setFormErro] = useState('')
  const [sucesso, setSucesso] = useState(false)

  useEffect(() => {
    carregarGastos()
  }, [])

  async function carregarGastos() {
    setLoading(true)
    const { data: rows, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('type', 'saida')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Erro ao carregar gastos:', error)
      setLoadError('Não foi possível carregar os gastos agora.')
    } else {
      setGastos(rows || [])
      setLoadError('')
    }
    setLoading(false)
  }

  function handleDesbloquear(e: React.FormEvent) {
    e.preventDefault()
    if (senha === MANAGER_PASSWORD) {
      setUnlocked(true)
      setSenhaErro('')
    } else {
      setSenhaErro('Senha incorreta.')
    }
  }

  async function handleLancarGasto(e: React.FormEvent) {
    e.preventDefault()
    setFormErro('')
    setSucesso(false)

    if (!descricao.trim()) {
      setFormErro('Descreve o que foi esse gasto.')
      return
    }

    const numValor = parseFloat(valor.replace(',', '.'))
    if (isNaN(numValor) || numValor <= 0) {
      setFormErro('Digite um valor válido.')
      return
    }

    setSalvando(true)
    try {
      const { error } = await supabase.from('transactions').insert({
        type: 'saida',
        categoria,
        description: descricao.trim(),
        amount: numValor,
        created_at: new Date(data).toISOString(),
      })

      if (error) throw error

      setDescricao('')
      setValor('')
      setSucesso(true)
      await carregarGastos()
    } catch (err) {
      console.error('Erro ao lançar gasto:', err)
      setFormErro('Erro ao salvar o gasto. Tente novamente.')
    } finally {
      setSalvando(false)
    }
  }

  const totalGastos = gastos.reduce((acc, g) => acc + g.amount, 0)
  const saldoRestante = getSaldoArrecadado() - totalGastos

  const porCategoria = gastos.reduce<Record<string, number>>((acc, g) => {
    const key = g.categoria || 'Outros'
    acc[key] = (acc[key] || 0) + g.amount
    return acc
  }, {})

  const categoriasOrdenadas = Object.entries(porCategoria).sort((a, b) => b[1] - a[1])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">💸</div>
          <p className="text-white/60">Carregando gastos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-white flex items-center gap-3">
        <span>💸</span>
        Gastos da Caixinha
      </h1>

      {loadError && (
        <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl text-sm">
          {loadError}
        </div>
      )}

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
              <p className="text-red-400 font-semibold">- R$ {formatCurrency(totalGastos)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Divisão de gastos por categoria */}
      <div className="bg-black/40 backdrop-blur-md rounded-2xl border border-primary-700 overflow-hidden">
        <div className="bg-gradient-to-r from-primary-700 to-primary-600 px-5 py-4">
          <h2 className="font-bold text-white text-lg flex items-center gap-3">
            <span className="text-2xl">📊</span>
            Divisão de Gastos
          </h2>
        </div>
        <div className="p-4">
          {categoriasOrdenadas.length === 0 ? (
            <p className="text-white/50 text-center py-6">Nenhum gasto lançado ainda.</p>
          ) : (
            <div className="space-y-3">
              {categoriasOrdenadas.map(([cat, total]) => {
                const pct = totalGastos > 0 ? (total / totalGastos) * 100 : 0
                return (
                  <div key={cat}>
                    <div className="flex justify-between items-center mb-1 text-sm">
                      <span className="text-white/80 font-medium flex items-center gap-2">
                        <span>{emojiDe(cat)}</span>
                        {cat}
                      </span>
                      <span className="text-white/60 font-mono">
                        R$ {formatCurrency(total)} ({pct.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="h-2.5 bg-primary-900/60 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-red-600 to-orange-400 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Botão discreto pra abrir a Área do Gerente */}
      <button
        onClick={() => setGerenteAberto(true)}
        aria-label="Área do gerente"
        className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-black/50 hover:bg-gold-600/80 border border-white/10 hover:border-gold-500 text-white/40 hover:text-white text-xl flex items-center justify-center transition-colors shadow-lg"
      >
        +
      </button>

      {/* Área do gerente (modal, só aparece ao clicar no +) */}
      {gerenteAberto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setGerenteAberto(false)}
        >
          <div
            className="bg-gradient-to-br from-primary-900/95 to-primary-950/95 rounded-2xl border border-gold-700/40 overflow-hidden max-w-lg w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-gold-700/80 to-gold-600/80 px-5 py-4 flex items-center justify-between">
              <h2 className="font-bold text-white text-lg flex items-center gap-3">
                <span className="text-2xl">🔒</span>
                Área do Gerente
              </h2>
              <button
                onClick={() => setGerenteAberto(false)}
                aria-label="Fechar"
                className="text-white/70 hover:text-white text-xl leading-none"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              {!unlocked ? (
            <form onSubmit={handleDesbloquear} className="max-w-xs mx-auto space-y-3">
              <p className="text-white/60 text-sm text-center">
                Digite a senha pra lançar um novo gasto
              </p>
              <input
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Senha"
                className="w-full bg-primary-900/50 border border-gold-600/50 rounded-xl px-4 py-3 text-white text-center placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
              {senhaErro && (
                <p className="text-red-400 text-sm text-center">{senhaErro}</p>
              )}
              <button
                type="submit"
                className="w-full bg-gold-600 hover:bg-gold-500 text-white py-3 rounded-xl font-semibold transition-colors"
              >
                Entrar
              </button>
            </form>
          ) : (
            <form onSubmit={handleLancarGasto} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Categoria
                </label>
                <select
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="w-full bg-primary-900/50 border border-gold-600/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-gold-500"
                >
                  {CATEGORIAS_GASTO.map((cat) => (
                    <option key={cat} value={cat} className="bg-primary-900 text-white">
                      {emojiDe(cat)} {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Do que foi esse gasto
                </label>
                <input
                  type="text"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Ex: Reserva da pousada, Gás do churrasco..."
                  className="w-full bg-primary-900/50 border border-gold-600/50 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Valor (R$)
                  </label>
                  <input
                    type="text"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    placeholder="0,00"
                    className="w-full bg-primary-900/50 border border-gold-600/50 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Data
                  </label>
                  <input
                    type="date"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                    className="w-full bg-primary-900/50 border border-gold-600/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
              </div>

              {formErro && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl text-sm">
                  {formErro}
                </div>
              )}
              {sucesso && (
                <div className="bg-green-500/20 border border-green-500/50 text-green-300 px-4 py-3 rounded-xl text-sm">
                  Gasto lançado com sucesso!
                </div>
              )}

              <button
                type="submit"
                disabled={salvando}
                className={`
                  w-full py-3 rounded-xl font-semibold transition-all
                  ${
                    salvando
                      ? 'bg-gold-600/50 cursor-not-allowed text-white/50'
                      : 'bg-gold-600 hover:bg-gold-500 text-white'
                  }
                `}
              >
                {salvando ? 'Salvando...' : 'Lançar Gasto'}
              </button>
            </form>
              )}
            </div>
          </div>
        </div>
      )}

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
                  {emojiDe(gasto.categoria)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{gasto.description}</p>
                  <p className="text-sm text-white/50">
                    {gasto.categoria || 'Outros'} · {formatDate(gasto.created_at)}
                  </p>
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
