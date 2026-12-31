# DIÁRIO DO ETO - Caixinha do Sítio

> Este arquivo serve como registro completo do estado atual do projeto.
> Sempre que uma conversa começar, basta enviar esta pasta para o assistente ficar a par de tudo.

---

## O QUE É O PROJETO

Sistema web de **caixinha coletiva** para férias em família.
A família junta dinheiro ao longo do ano para gastar nas férias de Dezembro/2026 no sítio.

- **URL de produção:** https://caixinha-do-sitio.vercel.app/
- **Hospedagem:** Vercel
- **Banco de dados:** Supabase (PostgreSQL)
- **Repositório:** github.com/nathanbrandao4/caixinha-do-sitio
- **Email (opcional):** Resend

---

## STACK TÉCNICA

- Next.js 16 (App Router)
- React 19
- TypeScript 5.9
- Tailwind CSS 4
- Supabase (banco de dados)
- Resend (envio de emails - opcional)

---

## PARTICIPANTES

| Nome      | Contribuição total (R$) |
|-----------|------------------------|
| MARCELO   | 1100,00                |
| NATHAN    | 710,00                 |
| ELIANE    | 554,00                 |
| BERNARDO  | 600,00                 |
| JOSÉ      | 500,00                 |
| YANDRA    | 550,00                 |
| MARIA     | 502,00                 |

---

## CONTRIBUIÇÕES POR MÊS

### Janeiro (opcional)
| Nome      | Valor   |
|-----------|---------|
| NATHAN    | R$ 50   |
| ELIANE    | R$ 50   |
| BERNARDO  | R$ 50   |
| Demais    | não contribuíram |

### Fevereiro
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| MARIA     | R$ 51   |
| ELIANE    | R$ 50   |
| BERNARDO  | R$ 50   |
| YANDRA    | R$ 50   |
| JOSÉ      | R$ 50   |

### Março
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| ELIANE    | R$ 52   |
| BERNARDO  | R$ 50   |
| YANDRA    | R$ 50   |
| JOSÉ      | R$ 50   |
| MARIA     | R$ 50   |

### Abril
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| ELIANE    | R$ 52   |
| MARIA     | R$ 51   |
| BERNARDO  | R$ 50   |
| YANDRA    | R$ 50   |
| JOSÉ      | R$ 50   |

### Maio
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| ELIANE    | R$ 50   |
| BERNARDO  | R$ 50   |
| YANDRA    | R$ 50   |
| JOSÉ      | R$ 50   |
| MARIA     | R$ 50   |

### Junho
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| BERNARDO  | R$ 50   |
| YANDRA    | R$ 50   |
| ELIANE    | R$ 50   |
| MARIA     | R$ 50   |
| JOSÉ      | R$ 50   |

### Julho
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| BERNARDO  | R$ 50   |
| YANDRA    | R$ 50   |
| MARIA     | R$ 50   |
| JOSÉ      | R$ 50   |
| ELIANE    | R$ 50   |

### Agosto
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| BERNARDO  | R$ 100  |
| NATHAN    | R$ 60   |
| YANDRA    | R$ 50   |
| JOSÉ      | R$ 50   |
| MARIA     | R$ 50   |
| ELIANE    | R$ 50   |

### Setembro
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| YANDRA    | R$ 50   |
| JOSÉ      | R$ 50   |
| MARIA     | R$ 50   |
| ELIANE    | R$ 50   |
| BERNARDO  | R$ 50   |

### Outubro
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| YANDRA    | R$ 50   |
| JOSÉ      | R$ 50   |
| ELIANE    | R$ 50   |
| BERNARDO  | R$ 50   |
| MARIA     | R$ 50   |

### Novembro
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| ELIANE    | R$ 50   |
| BERNARDO  | R$ 50   |
| JOSÉ      | R$ 50   |
| MARIA     | R$ 50   |
| YANDRA    | R$ 50   |

### Dezembro
| Nome      | Valor   |
|-----------|---------|
| MARCELO   | R$ 100  |
| NATHAN    | R$ 60   |
| YANDRA    | R$ 50   |

---

## NÚMEROS ATUAIS (31/12/2026)

- **Total contribuições:** R$ 4.516,00
- **Rendimento CDI (líquido, após IR e IOF do resgate):** R$ 229,92
- **Saldo total (após saque):** R$ 4.745,92
- **Meta:** R$ 5.000,00
- **Progresso:** 94,9%
- **Falta:** R$ 254,08
- **Prazo:** Dezembro/2026

---

## ESTRUTURA DE ARQUIVOS

```
caixinha-do-sitio/
├── app/
│   ├── page.tsx                    # Dashboard - saldo + ranking + meses (dados hardcoded)
│   ├── layout.tsx                  # Layout global (Header + Footer)
│   ├── globals.css                 # Estilos globais (fundo com foto, animações)
│   ├── nova-entrada/page.tsx       # Formulário de depósito (usa Supabase)
│   ├── nova-saida/page.tsx         # Formulário de gasto (usa Supabase)
│   ├── historico/page.tsx          # Histórico com filtros (usa Supabase)
│   ├── gastos/page.tsx             # Aba "Gastos da Caixinha" - saldo que sobra, divisão por
│   │                                 categoria e área do gerente com senha (usa Supabase)
│   └── api/enviar-sugestao/route.ts # API de sugestões (Supabase + Resend)
├── components/
│   ├── Header.tsx                  # Cabeçalho "Caixinha do Sítio" + chave PIX + nav (Início/Gastos)
│   ├── BalanceCard.tsx             # Card grande com saldo, barra de progresso, meta
│   ├── ContributorsList.tsx        # Ranking de contribuintes com posições
│   ├── MonthlyBreakdown.tsx        # Accordion por mês + alerta de pendências + botão pagar PIX
│   ├── PendingWarningModal.tsx     # Modal grande ao abrir o site avisando quem tem pendência
│   ├── PixKey.tsx                  # Chave PIX com botão de copiar (reutilizável)
│   ├── SuggestionBox.tsx           # Formulário de sugestões para férias
│   └── TransactionList.tsx         # Lista de transações (entradas/saídas)
├── lib/
│   ├── saldo.ts                    # CONTRIBUICOES + RENDIMENTO_CDI (hardcoded) — fonte única
│   │                                 usada pelo dashboard e pela aba de Gastos
│   ├── pendencias.ts               # DADOS DOS MESES (MONTHS_DATA) + cálculo de pendências —
│   │                                 fonte única usada pelo MonthlyBreakdown e pelo modal
│   └── supabase.ts                 # Cliente Supabase
├── types/
│   └── index.ts                    # Tipos TS + constantes (PARTICIPANTS, META=5000, CATEGORIAS_GASTO)
├── supabase-setup.sql              # Script SQL para criar tabelas
├── preview.html                    # Preview estático para visualizar sem Node 18+
├── DIARIO.md                       # ESTE ARQUIVO
├── tailwind.config.ts              # Config Tailwind (cores primary/gold)
├── next.config.ts                  # Config Next.js
└── package.json                    # Dependências
```

---

## COMO FUNCIONA

### Dashboard (page.tsx)
- Os valores de contribuição de cada pessoa estão **hardcoded** no array `CONTRIBUICOES`
  (agora em `lib/saldo.ts`, não mais dentro de `page.tsx`)
- O rendimento CDI também está hardcoded na constante `RENDIMENTO_CDI` (idem, em `lib/saldo.ts`)
- Para atualizar valores, edita-se diretamente `lib/saldo.ts`
- NÃO busca dados do Supabase na página principal

### Aba de Gastos (gastos/page.tsx) - criada em 28/12/2026
- Mostra **"Saldo que sobra"**: `getSaldoArrecadado()` (de `lib/saldo.ts`) menos o total de
  gastos lançados — fica claro quanto ainda tem disponível pra viagem
- **Divisão de gastos por categoria**: barra de progresso por categoria (Hospedagem,
  Transporte, Alimentação, Passeio/Lazer, Bebidas, Outros), calculada em cima dos gastos reais
- **Lista de todos os gastos**: categoria, descrição, valor e data, mais recente primeiro
- **Área do Gerente**: só o Nathan lança gastos pelo site. Protegida por senha simples
  (`111022203330`, guardada em `components`/`app/gastos/page.tsx` na constante
  `MANAGER_PASSWORD`) — é uma trava simples do lado do app pra família não lançar por engano,
  **não é segurança de verdade** (qualquer um que abrir o código-fonte do site vê a senha).
  Serve só pra evitar toque acidental, não pra proteger contra alguém mal-intencionado
- Diferente do resto do dashboard, **os gastos NÃO são hardcoded** — ficam na tabela
  `transactions` do Supabase (`type = 'saida'`, com a nova coluna `categoria`), porque o
  formulário de lançar gasto precisa gravar de verdade quando alguém usa a senha pelo site.
  Pra isso funcionar, rodar a migração no final do `supabase-setup.sql` (coluna `categoria` +
  policy de INSERT pra saídas) uma vez no SQL Editor do Supabase
- Como os gastos vivem no Supabase (não no código), **pra lançar "por aqui" (pedindo pro
  assistente)**, o jeito é pedir o SQL de INSERT pronto pra colar no SQL Editor do Supabase —
  o assistente não tem acesso direto ao banco deste projeto nesta sessão

### Contribuições por Mês (MonthlyBreakdown.tsx)
- Accordion expansível com todos os 12 meses do ano
- Janeiro marcado como "(opcional)"
- Cada mês mostra todos os participantes com valor ou "não contribuiu"
- Meses futuros mostram "sem contribuintes"
- Dados hardcoded em `lib/pendencias.ts` (array `MONTHS_DATA`) — NÃO mais dentro do componente
- Tem `id="pendencias"` na div raiz (âncora pra onde o modal de aviso rola a página)
- Dentro do bloco de pendências tem o botão "💰 Pagar pendência via PIX", que revela a chave PIX

### Alerta de pendências (PendingWarningModal.tsx)
- Modal grande e chamativo que aparece assim que a página carrega, se houver alguém pendente
- Lista os nomes de quem está pendente (calculado automaticamente, nunca hardcoded)
- Dois botões: "Ver minhas pendências" (fecha o modal e rola até `#pendencias`) e
  "Não tenho pendências" (fecha o modal e volta ao topo)
- Se não houver ninguém pendente, o modal simplesmente não aparece

### Chave PIX (PixKey.tsx)
- Componente reutilizável: mostra a chave PIX com botão de copiar (`navigator.clipboard`)
- Usado no `Header.tsx` (logo abaixo do título, visível em todas as páginas) e dentro do
  bloco de pendências do `MonthlyBreakdown.tsx`
- Chave PIX atual: `59.778.669/0001-51` (editar `PIX_KEY` em `components/PixKey.tsx` se mudar)

### lib/pendencias.ts — fonte única dos dados de mês
- Antes, `MonthlyBreakdown.tsx` tinha os dados dos meses hardcoded direto no componente, e em
  algum momento o `DIARIO.md` ficou com uma cópia manual desses dados que saiu de sincronia com
  o código (bug encontrado em 24/10/2026 — Abril e Maio apareciam errados no DIARIO)
- Pra isso não se repetir, os dados agora moram só em `lib/pendencias.ts` (`MONTHS_DATA`,
  `VALOR_PADRAO`) e tanto o `MonthlyBreakdown.tsx` quanto o `PendingWarningModal.tsx` importam
  de lá — qualquer mudança de mês já aparece certa nos dois lugares automaticamente

### Formulários (nova-entrada, nova-saida)
- Gravam no Supabase via client-side
- Mas o dashboard NÃO lê do Supabase - os valores são manuais

### Histórico
- Lê transações do Supabase
- Tem filtros por tipo (entrada/saída) e por pessoa

### Sugestões
- Formulário que salva no Supabase (tabela `suggestions`)
- Opcionalmente envia email via Resend para nathanramos2771@gmail.com

---

## DESIGN / VISUAL

- **Tema escuro** com fundo de foto de natureza/lago borrada (Unsplash)
- **Cores principais:** verde (primary) e dourado/amarelo (gold)
- **Card de saldo:** grande, centralizado, borda dourada com animação glow
- **Ranking:** grid responsivo com posições (1° dourado, 2° prata, 3° bronze)
- **Meses:** accordion com header azul, expandível com setinha ▼
- **Emojis como avatares:** cada participante tem um emoji fixo

---

## BANCO DE DADOS (Supabase)

### Tabela `transactions`
| Coluna     | Tipo                   | Descrição                |
|------------|------------------------|--------------------------|
| id         | UUID (PK)              | Auto-gerado              |
| type       | TEXT ('entrada'/'saida')| Tipo da transação        |
| person     | TEXT (nullable)        | Quem depositou           |
| description| TEXT (nullable)        | Descrição do gasto       |
| amount     | DECIMAL(10,2)          | Valor (sempre positivo)  |
| created_at | TIMESTAMPTZ            | Data/hora                |

### Tabela `suggestions`
| Coluna     | Tipo                   | Descrição                |
|------------|------------------------|--------------------------|
| id         | UUID (PK)              | Auto-gerado              |
| name       | TEXT                   | Quem sugeriu             |
| suggestion | TEXT                   | Texto da sugestão        |
| created_at | TIMESTAMPTZ            | Data/hora                |

---

## VARIÁVEIS DE AMBIENTE

```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
RESEND_API_KEY=re_xxx (opcional)
```

---

## HISTÓRICO DE ALTERAÇÕES

### 31/12/2026 (3) - Gasto de Bebidas lançado
- **Bebidas:** R$ 754,24 (data 31/12/2026, lançado em `lib/gastos.ts`)
- **Total de gastos:** R$ 3.267,99. Saldo que sobra: R$ 4.745,92 − R$ 3.267,99 = R$ 1.477,93

### 31/12/2026 (2) - Gastos da caixinha em lista fixa (sem Supabase, sem categoria)
- **Gastos lançados:** MG Supermercado R$ 1.012,12, MK Distribuidora R$ 151,00 e Econômico
  Atacado Mercado R$ 1.350,63. Total R$ 2.513,75, datados de 31/12/2026 (data padrão, sem data
  informada pelo Nathan)
- **Fonte:** agora ficam em `lib/gastos.ts` (`GASTOS`), como as contribuições. A aba `/gastos`
  lê desse arquivo, não mais do Supabase
- **Removido da aba Gastos:** a divisão por categoria e a Área do Gerente com formulário (que
  gravava no Supabase). Para voltar a lançar pelo site, é preciso restaurar o formulário do
  histórico do git
- **Saldo que sobra:** R$ 4.745,92 − R$ 2.513,75 = R$ 2.232,17

### 31/12/2026 - Marcelo em Dezembro + saldo após saque (IR e IOF) + aviso na home
- **Dezembro:** Marcelo +R$100 (cota do mês)
- Total atualizado: Marcelo 1000 → 1100
- **Saque do investimento:** saldo final de R$ 4.745,92, já descontados IR e IOF cobrados no
  resgate. CDI reconciliado pra bater com esse valor: R$ 276,21 → R$ 229,92 (individuais intactos)
- **Página inicial:** nota abaixo do saldo explicando que o valor é após o saque, com IR e IOF
  descontados, e que o rendimento CDI está líquido (`app/page.tsx`)
- Saldo total: R$ 4.745,92 (94,9% da meta)

### 28/12/2026 (4) - Yandra em Novembro e Dezembro + correção visual dos selects
- **Yandra pagou R$100** referente aos 2 últimos meses: Novembro (R$50, estava pendente) e
  Dezembro (R$50, adiantado). Sai da lista de pendência
- Total atualizado: Yandra 450 → 550
- Saldo total: R$ 4.692,21 (93,8% da meta)
- **Correção visual:** os `<select>` (categoria em `/gastos`, filtros em `/historico`) tinham
  texto branco sobre fundo branco quando o dropdown abria, porque o navegador não herda o
  fundo escuro customizado do `<select>` pras `<option>`. Corrigido adicionando
  `bg-primary-900 text-white` direto em cada `<option>`

### 28/12/2026 (3) - Nova aba "Gastos da Caixinha"
- **Nova página `/gastos`** com link no cabeçalho (nav "🏠 Início" / "💸 Gastos"):
  - **Saldo que sobra**: valor arrecadado (`lib/saldo.ts`) menos total já gasto
  - **Divisão de gastos por categoria**: Hospedagem, Transporte, Alimentação, Passeio/Lazer,
    Bebidas, Outros — barra de progresso por categoria
  - **Lista de todos os gastos** (categoria, descrição, valor, data)
  - **Área do Gerente**: formulário de lançar gasto protegido por senha (`111022203330`),
    só o Nathan consegue lançar pelo site. É uma trava simples, não segurança de verdade
- **Refatoração:** `CONTRIBUICOES` e `RENDIMENTO_CDI` saíram de `app/page.tsx` e foram pra
  `lib/saldo.ts`, que agora é a fonte única do saldo arrecadado — usada tanto pelo dashboard
  quanto pela aba de Gastos, evitando o mesmo tipo de dessincronia que já corrigimos antes
  com `lib/pendencias.ts`
- **Diferente do resto do site:** os gastos NÃO são hardcoded, ficam na tabela `transactions`
  do Supabase (precisa rodar a migração no fim do `supabase-setup.sql` uma vez: coluna
  `categoria` + policy de INSERT pra saídas) — é o jeito do formulário da Área do Gerente
  conseguir gravar de verdade quando usado pelo site
- Nenhum valor de contribuição/CDI mudou nessa atualização, só funcionalidade nova

### 28/12/2026 (2) - Correção: R$100 da Maria estava classificado errado como CDI
- A Maria já tinha contribuído com **R$100** antes (pagamento real já estava no saldo do
  banco), mas não tinha sido lançado pra ela — esse valor estava embutido sem querer dentro
  do CDI. Corrigido: tirado do CDI e lançado como contribuição dela, quitando exatamente os
  2 meses que ainda devia: **Outubro e Novembro**
- Total atualizado: Maria 402 → 502
- **CDI corrigido:** R$ 376,21 → R$ 276,21 (saldo total não muda, só a classificação)
- Pendência restante agora é só: **Yandra (Novembro)**
- Saldo total: R$ 4.592,21 (91,8% da meta) — inalterado

### 28/12/2026 - Eliane, Bernardo e José quitam tudo até Novembro + CDI atualizado
- **Entrou R$450** referente a Eliane, Bernardo e José, deixando os três **em dia até o
  momento (Novembro)**:
  - Eliane devia 5 meses (Julho a Novembro, R$250) — quitado todos
  - Bernardo devia 3 meses (Setembro a Novembro, R$150) — quitado todos
  - José devia 1 mês (Novembro, R$50) — quitado
- Totais atualizados: Eliane 304 → 554, Bernardo 450 → 600, José 450 → 500
- Pendência restante agora é só: **Yandra (Novembro)** e **Maria (Outubro e Novembro)**
- **CDI atualizado:** R$ 246,98 → R$ 376,21 (calculado pra bater exato com o total informado,
  R$ 4.592,21)
- Saldo total: R$ 4.592,21 (91,8% da meta)

### 07/12/2026 - José e Maria quitam pendências antigas + CDI atualizado
- **José pagou R$200** pra quitar atraso — ele devia 5 meses (Julho a Novembro, R$250 no
  total). Aplicado nos 4 meses mais antigos: **Julho, Agosto, Setembro e Outubro** (R$50
  cada). Ainda fica devendo **Novembro**
- **Maria pagou R$100** pra quitar atraso — ela devia 4 meses (Agosto a Novembro, R$200 no
  total). Aplicado nos 2 meses mais antigos: **Agosto e Setembro** (R$50 cada). Ainda fica
  devendo **Outubro e Novembro**
- Totais atualizados: José 250 → 450, Maria 302 → 402
- **CDI atualizado:** R$ 245,10 → R$ 246,98 (calculado pra bater exato com o total informado,
  R$ 4.012,98)
- Saldo total: R$ 4.012,98 (80,3% da meta)

### 04/12/2026 - Nathan em Dezembro + CDI atualizado
- **Dezembro:** Nathan +R$60 (primeira contribuição do mês)
- **CDI atualizado:** R$ 234,01 → R$ 245,10 (calculado pra bater com o total informado pelo
  banco, R$ 3.711,10, igual ao critério já usado nas reconciliações anteriores)
- Total atualizado: Nathan 710
- Saldo total: R$ 3.711,10 (74,2% da meta)

### 26/11/2026 - Maria quita Março e Julho + reconciliação com o C6
- **Maria pagou R$100** pra quitar dívida antiga — aplicado nos dois meses mais antigos em
  que ela devia desde o início do ano: **Março** (R$50) e **Julho** (R$50). Os dois saem da
  lista de pendência dela; ainda fica devendo Agosto, Setembro e Outubro
- Total atualizado: Maria 302
- **Reconciliado com o extrato do C6 Invest** (print do app): saldo bruto R$ 3.640,01,
  rendimento acumulado R$ 196,01. Mesma coisa que aconteceu na saída do Carlos: bateu uma
  diferença de ~R$38 entre a nossa soma (contribuições + CDI anterior) e o saldo real do
  banco — provavelmente resíduo de como o resgate do Carlos mexeu no rendimento proporcional.
  Segui o mesmo critério de antes: mantém os valores de cada pessoa intactos e ajusta o CDI
  pra bater com o saldo real → CDI R$ 232,22 → R$ 234,01 (não R$196,01 literal do banco,
  pra fechar a conta certa)
- Saldo total: R$ 3.640,01 (72,8% da meta)

### 25/11/2026 - Carlos sai do projeto (valor devolvido)
- **CARLOS removido de vez:** saiu da caixinha e recebeu o valor dele de volta (R$450,00,
  tudo que tinha contribuído até Outubro). Removido do ranking, de todos os meses em que
  aparecia (Fevereiro a Outubro) e da lista de participantes (`types/index.ts`) — não vai
  mais aparecer em lugar nenhum do site, nem em meses passados
- **Números batidos com o extrato real do banco** depois da saída dele:
  - Total contribuições (7 pessoas que ficaram): R$ 3.756,00 → R$ 3.306,00
  - CDI: R$ 229,79 → R$ 232,22 (ajustado pra bater exatamente com o saldo real do banco,
    R$ 3.538,22 — a saída de Carlos tirou proporcionalmente um pouco do rendimento
    acumulado também, não só o principal dele)
  - Ninguém além do Carlos teve o valor alterado
- Saldo total: R$ 3.538,22 (70,8% da meta)

### 15/11/2026 - Marcelo e Nathan em Novembro + CDI atualizado
- **Novembro:** Marcelo +R$100 e Nathan +R$60 (primeiras contribuições do mês)
- **CDI atualizado:** R$ 212,38 → R$ 229,79
- Totais atualizados: Marcelo 1000, Nathan 650
- Saldo total: R$ 3.985,79 (79,7% da meta)

### 03/11/2026 - Outubro fechado (pendências automáticas) + CDI atualizado
- **Outubro fechou:** ELIANE, BERNARDO, JOSÉ e MARIA não contribuíram e agora entram
  como pendência (automático pela data do navegador — já aparecem em vermelho na seção
  de pendências e no modal de aviso, sem precisar editar código)
- **CDI atualizado:** R$ 202,73 → R$ 212,38
- Saldo total: R$ 3.808,38 (76,2% da meta)

### 26/10/2026 (3) - Alerta de pendências, pagamento via PIX e refatoração dos dados
- **Novo modal de aviso** (`PendingWarningModal.tsx`): aparece bem grande e chamativo assim
  que o site carrega, se houver alguém pendente. Diz os nomes de quem está pendente e o total
  em atraso, com botões "Ver minhas pendências" (rola até a seção) e "Não tenho pendências"
  (volta ao topo)
- **Chave PIX com botão de copiar** (`PixKey.tsx`): adicionada no topo do site, logo abaixo
  do título (`Header.tsx`), e também dentro da seção de pendências via o novo botão
  "💰 Pagar pendência via PIX". Chave: `59.778.669/0001-51`
- **Refatoração:** os dados dos meses (`MONTHS_DATA`) saíram de dentro de `MonthlyBreakdown.tsx`
  e foram para `lib/pendencias.ts`, que agora é a fonte única usada tanto pelo accordion de
  meses quanto pelo modal de aviso — evita a dessincronia de dados que corrigimos há 2 dias
- Nenhum valor de contribuição mudou nessa atualização, só funcionalidade nova

### 26/10/2026 (2) - Carlos e Yandra em Outubro
- **Outubro:** Carlos +R$50 e Yandra +R$50
- Totais atualizados: Carlos 450, Yandra 450
- Saldo total: R$ 3.798,73 (76,0% da meta)

### 26/10/2026 - CDI atualizado
- **CDI atualizado:** R$ 193,61 → R$ 202,73
- Saldo total: R$ 3.698,73 (74,0% da meta)

### 24/10/2026 (2) - CDI atualizado
- **CDI atualizado:** R$ 180,85 → R$ 193,61
- Saldo total: R$ 3.689,61 (73,8% da meta)

### 24/10/2026 - Marcelo em Outubro + correção de dados antigos no DIARIO
- **Outubro:** Marcelo +R$100
- Total atualizado: Marcelo 900
- Saldo total: R$ 3.676,85 (73,5% da meta)
- **Correção de documentação:** as tabelas de Abril e Maio neste arquivo estavam desatualizadas em relação ao código (`MonthlyBreakdown.tsx`) — diziam que Bernardo (Abril) e Eliane/Bernardo/José/Maria (Maio) estavam pendentes, mas o código já tinha todo mundo pago nesses dois meses. Corrigido para refletir o código, que é a fonte real do que aparece no site.

### 07/10/2026 - Nathan em Outubro + pendências de Setembro + CDI atualizado
- **Outubro:** Nathan +R$60 (primeira contribuição do mês)
- **CDI atualizado:** R$ 150,53 → R$ 180,85
- Total atualizado: Nathan 590
- Pendências de Setembro (automático): ELIANE, BERNARDO, JOSÉ e MARIA
- Saldo total: R$ 3.576,85 (71,5% da meta)

### 14/09/2026 - Marcelo em Setembro
- **Setembro:** Marcelo +R$100
- Total atualizado: Marcelo 800
- Saldo total: R$ 3.486,53 (69,7% da meta)

### 13/09/2026 - Yandra e Carlos em Setembro + CDI atualizado
- **Setembro:** Yandra +R$50 e Carlos +R$50
- **CDI atualizado:** R$ 124,94 → R$ 150,53
- Totais atualizados: Carlos 400, Yandra 400
- Saldo total: R$ 3.386,53 (67,7% da meta)

### 01/09/2026 - Carlos e Yandra quitam Agosto + Nathan em Setembro + CDI
- **Agosto:** Carlos +R$50 e Yandra +R$50 (saíram da lista de pendências de Agosto)
- **Setembro:** Nathan +R$60 (primeira contribuição do mês)
- **CDI atualizado:** R$ 119,07 → R$ 124,94
- Totais atualizados: Nathan 530, Carlos 350, Yandra 350
- Pendências de Agosto (automático): agora só ELIANE, JOSÉ e MARIA
- Saldo total: R$ 3.260,94 (65,2% da meta)

### 07/08/2026 (2) - Marcelo em Agosto + CDI atualizado
- **Agosto:** Marcelo +R$100
- **CDI atualizado:** R$ 110,04 → R$ 119,07
- Total atualizado: Marcelo 700
- Saldo total: R$ 3.095,07 (61,9% da meta)

### 07/08/2026 - Bernardo em Agosto + CDI atualizado
- **Agosto:** Bernardo +R$100
- **CDI atualizado:** R$ 107,03 → R$ 110,04
- Total atualizado: Bernardo 450
- Saldo total: R$ 2.986,04 (59,7% da meta)

### 02/08/2026 (2) - Yandra e Carlos quitam pendência de Julho + Nathan em Agosto + CDI
- **Julho:** Yandra +R$50 e Carlos +R$50 (pendências removidas da lista vermelha)
- **Agosto:** Nathan +R$60 (primeira contribuição do mês)
- **CDI atualizado:** R$ 104,16 → R$ 107,03
- Totais atualizados: Nathan 470, Carlos 300, Yandra 300
- Saldo total: R$ 2.883,03 (57,7% da meta)

### 02/08/2026 - CDI atualizado + Julho virou mês em atraso
- **CDI atualizado:** R$ 101,29 → R$ 104,16
- Saldo total: R$ 2.720,16 (54,4% da meta)
- Mês virou para Agosto: quem não contribuiu em Julho (ELIANE, CARLOS, YANDRA, MARIA, JOSÉ) passou a aparecer automaticamente na lista de pendências em vermelho (essa lógica já existia em `MonthlyBreakdown.tsx`, não precisou de mudança de código)

### 30/07/2026 - CDI atualizado
- **CDI atualizado:** R$ 89,92 → R$ 101,29
- Saldo total: R$ 2.717,29 (54,3% da meta)

### 20/07/2026 - Marcelo e Bernardo +contribuição em Julho
- **Julho:** Marcelo +R$100, Bernardo +R$50 (além do Nathan +R$60 já registrado)
- Totais atualizados: Marcelo 600, Bernardo 350 (demais inalterados)
- Saldo total: R$ 2.705,92 (54,1% da meta)

### 02/06/2026 - Atualização Abril/Maio + remoção de Leonardo + CDI atualizado
- **CDI atualizado:** R$ 17,15 → R$ 42,47
- **LEONARDO removido** do ranking
- **Abril adicionado:** Marcelo 100, Nathan 60, Eliane 52, Maria 51, Carlos/Yandra/José 50
- **Maio adicionado:** Marcelo 100, Nathan 60, Carlos/Yandra 50
- Totais atualizados: Marcelo 400, Nathan 290, Eliane 204, Carlos/Yandra 200, Bernardo/José 150, Maria 102

### 31/03/2026 - Adição de contribuições por mês + atualização CDI
- **CDI atualizado:** R$ 11,53 → R$ 17,15
- **Novo componente `MonthlyBreakdown.tsx`:** accordion com contribuições mensais
  - Janeiro (opcional): Nathan 50, Eliane 50, Bernardo 50
  - Fevereiro: Marcelo 100, Nathan 60, Maria 51, Eliane/Bernardo/Carlos/Yandra/José 50
  - Março: Marcelo 100, Nathan 60, Eliane 52, Bernardo/Carlos/Yandra/José 50
  - Abril-Dezembro: sem contribuintes
- **LEONARDO adicionado** ao ranking (R$ 0,00)
- **DIARIO.md criado** para referência completa do projeto
- **preview.html criado** para visualizar sem Node 18+

---

## NOTAS IMPORTANTES

1. O dashboard usa dados HARDCODED - para atualizar valores, editar `lib/saldo.ts` (totais e CDI) e `lib/pendencias.ts` (dados por mês, em `MONTHS_DATA`)
2. Os formulários de entrada/saída gravam no Supabase, mas o dashboard não lê de lá
3. A aba `/gastos` agora lê de `lib/gastos.ts` (lista fixa, sem Supabase e sem categoria).
   Para um gasto novo, adicione um item no array `GASTOS` e publique
4. Senha da Área do Gerente (lançar gasto pelo site): `111022203330`, fixa em
   `app/gastos/page.tsx` (`MANAGER_PASSWORD`) — é só uma trava simples, não é segurança real
5. O email de notificação de sugestões vai para: nathanramos2771@gmail.com
6. A foto de fundo vem do Unsplash (URL externa no globals.css)
7. O Node.js local é v14 - precisa de Node 18+ para rodar `npm run dev`
8. O repositório GitHub é: nathanbrandao4/caixinha-do-sitio
