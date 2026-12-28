'use client'

import Link from 'next/link'
import PixKey from './PixKey'

export default function Header() {
  return (
    <header className="bg-black/40 backdrop-blur-sm border-b border-yellow-500/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center py-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            <span className="text-yellow-400 drop-shadow-lg">Caixinha</span>
            <span className="text-white/70 text-2xl mx-3">do</span>
            <span className="text-green-400 drop-shadow-lg">Sítio</span>
          </h1>
          <p className="text-white/50 text-lg mb-4">Férias em Família 2026</p>
          <div className="flex justify-center mb-4">
            <PixKey compact />
          </div>
          <nav className="flex justify-center gap-4 text-sm">
            <Link href="/" className="text-white/60 hover:text-yellow-400 transition-colors">
              🏠 Início
            </Link>
            <Link
              href="/gastos"
              className="text-white/60 hover:text-yellow-400 transition-colors"
            >
              💸 Gastos
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
