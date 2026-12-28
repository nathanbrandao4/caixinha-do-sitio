-- =============================================
-- CAIXINHA DO SÍTIO - Script de Configuração
-- Execute este script no SQL Editor do Supabase
-- =============================================

-- Tabela de transações (entradas e saídas)
CREATE TABLE IF NOT EXISTS transactions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    type TEXT NOT NULL CHECK (type IN ('entrada', 'saida')),
    person TEXT,
    description TEXT,
    amount DECIMAL(10, 2) NOT NULL CHECK (amount > 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
CREATE INDEX IF NOT EXISTS idx_transactions_person ON transactions(person);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);

-- Habilitar Row Level Security (RLS)
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Apenas leitura pública (site somente visualização)
CREATE POLICY "Permitir leitura pública de transações"
    ON transactions FOR SELECT
    USING (true);

-- =============================================
-- DADOS INICIAIS
-- =============================================

INSERT INTO transactions (type, person, amount, created_at)
VALUES
    ('entrada', 'NATHAN', 50.00, NOW()),
    ('entrada', 'ELIANE', 50.00, NOW());

-- =============================================
-- ABA DE GASTOS (28/12/2026)
-- Execute só isto se a tabela "transactions" já existir
-- (projeto criado antes desta data)
-- =============================================

-- Categoria do gasto (pra divisão de gastos na aba "Gastos")
ALTER TABLE transactions ADD COLUMN IF NOT EXISTS categoria TEXT;

-- Permite que o site registre novos gastos (saídas) direto pela aba de Gastos,
-- protegido por senha do lado do app (não é segurança de banco, é só pra
-- evitar lançamento por engano)
DO $$ BEGIN
    CREATE POLICY "Permitir inserir saidas"
        ON transactions FOR INSERT
        WITH CHECK (type = 'saida');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
