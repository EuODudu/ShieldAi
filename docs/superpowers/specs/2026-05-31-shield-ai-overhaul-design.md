# Shield AI Dashboard — Overhaul Completo

**Data:** 2026-05-31  
**Contexto:** Produto B2B (empresas protegendo operações contra chargeback/fraude). Desktop only.

## Escopo

1. **Login page** — split screen, auth mockada com localStorage
2. **Header** — breadcrumb + badge "Ao Vivo" + badge de créditos (→ /credits) + avatar empresa
3. **Sidebar** — footer com nome da empresa/usuário/cargo + badge de plano no header
4. **Dashboard KPIs** — borda gradiente no hover, counter animado, glow nos ícones
5. **Página de Créditos** — saldo atual, 3 pacotes B2B, histórico de recargas
6. **CSS** — counter animado, pulse no "Ao Vivo", hover glow discreto

## Arquivos

| Arquivo | Ação |
|---|---|
| `src/pages/Login.tsx` | criar |
| `src/pages/Credits.tsx` | criar |
| `src/components/Layout.tsx` | editar |
| `src/components/AppSidebar.tsx` | editar |
| `src/App.tsx` | editar (rotas + auth guard) |
| `src/index.css` | editar (animações) |
| `src/pages/Dashboard.tsx` | editar (KPI cards) |

## Monetização

Modelo: créditos por transação analisada (não assinatura).  
Pacotes: Starter 10k / R$490 · Growth 50k / R$1.990 · Enterprise 200k+ / sob consulta.
