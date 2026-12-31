import BalanceCard from '@/components/BalanceCard'
import ContributorsList from '@/components/ContributorsList'
import MonthlyBreakdown from '@/components/MonthlyBreakdown'
import PendingWarningModal from '@/components/PendingWarningModal'
import { CONTRIBUICOES, RENDIMENTO_CDI, getSaldoArrecadado } from '@/lib/saldo'

export default function HomePage() {
  const balance = getSaldoArrecadado()

  return (
    <div className="flex flex-col items-center px-4 py-8">
      <PendingWarningModal />
      {/* Saldo GRANDE e Centralizado */}
      <div className="w-full max-w-2xl mb-12">
        <BalanceCard balance={balance} />
      </div>

      {/* Rendimento CDI - discreto + nota sobre o resgate */}
      <div className="w-full max-w-3xl mb-8 text-center">
        <p className="text-white/50 text-sm">
          Saldo após o saque do investimento, já com IR e IOF descontados
        </p>
        <p className="text-white/30 text-xs mt-1">
          Inclui R$ {RENDIMENTO_CDI.toFixed(2).replace('.', ',')} de rendimento CDI (líquido)
        </p>
      </div>

      {/* Lista de Contribuintes */}
      <div className="w-full max-w-3xl mb-12">
        <ContributorsList totals={CONTRIBUICOES} />
      </div>

      {/* Contribuições por Mês */}
      <div className="w-full max-w-3xl">
        <MonthlyBreakdown />
      </div>
    </div>
  )
}
