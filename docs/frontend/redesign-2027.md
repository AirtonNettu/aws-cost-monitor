# Redesign do FinOps — 01/01/2027

## Direção visual

Interface de análise financeira com fundo neutro, texto grafite e azul cobalto.
Manrope é a fonte da interface; IBM Plex Mono identifica metadados e valores em
tabela. As fontes são hospedadas com os demais arquivos estáticos, sem serviços
externos. As licenças estão em `frontend/public/fonts.LICENSE.txt`.

O tema claro é o ponto de partida desta revisão. A preferência claro/escuro é
persistida em `cost-monitor-theme-v2`; a configuração visual anterior permanece
intocada, sem ser reutilizada como preferência explícita para a nova identidade.

## Hierarquia e navegação

- Menu lateral compacto e cinco rotas preservadas.
- Título e contexto antes dos filtros de período/tag.
- Filtros permanecem montados durante o carregamento e os erros, preservando
  sua posição e o foco do usuário.
- Indicadores financeiros recebem destaque; metadados são secundários.
- Tabelas alinham valores à direita e mantêm rolagem dentro do próprio painel.
- Gráficos usam cores consistentes entre os setores e suas legendas.

## Alertas

O resumo por prioridade é um filtro interativo, com botões `aria-pressed` e
contagens derivadas da lista fornecida. O filtro não altera valores financeiros
nem cria novas recomendações. As mensagens e severidades continuam vindo dos
snapshots. O guia lateral explica a leitura das prioridades e o limite temporal
dos dados.

## Responsividade e acessibilidade

Pontos de adaptação em 1250, 1000, 760 e 370 px. O menu móvel tem fundo de
fechamento, Escape, contenção do foco, retorno ao botão de abertura e restauração
da rolagem. Fora da tela, o menu fechado fica invisível para navegação por teclado.

Os controles de período/tag mantêm nomes acessíveis independentemente da
apresentação visual. A exportação real continua disponível na instalação API,
inclusive no layout móvel; somente o controle indisponível da demo é omitido no
celular. Movimentos respeitam `prefers-reduced-motion`.

## Contratos preservados

O redesign não modifica os cálculos financeiros, credenciais, transporte de
snapshots ou isolamento da demo. `npm run build:demo` continua excluindo os
módulos HTTP/sessão e emitindo a política `connect-src 'none'`.

## Verificação

Testes de interação cobrem troca de tema, prioridade e restauração da lista,
pesquisa/ordenação, período/tag, histórico, estados vazios/erro, teclado e
fechamento do menu. A validação inclui ESLint, contrato FastAPI → Zod, os dois
builds e a auditoria estática do repositório. A revisão visual ocorre na prévia
da branch antes da integração à `main`.
