# Demonstração pública e instalação própria

O AWS Cost Monitor é um projeto de portfólio que pode ser instalado por outras
pessoas. A demonstração pública apresenta dados fictícios e não conecta a conta
AWS do autor nem a conta de quem visita a página.

## O que funciona na demonstração

- Visão geral, gráficos e análise por serviço.
- Filtros de período e tag, alertas e histórico de exemplo.
- Temas claro e escuro e navegação em dispositivos móveis.
- Exemplo de interpretação por IA, identificado como conteúdo ilustrativo.

Os números, históricos e textos de IA são exemplos locais. Atualizar o snapshot
recarrega o cenário da demonstração; não inicia uma coleta AWS. A exportação
permanece desabilitada na demonstração. Não há formulário de credenciais,
cadastro, integração de contas ou serviço SaaS compartilhado.

## Publicar na Cloudflare Pages

A publicação usa somente o frontend estático. O comando `build:demo` possui uma
entrada própria que importa os dados simulados diretamente. Ele não utiliza
`VITE_DATA_MODE`, `VITE_API_BASE_URL` ou `VITE_MOCK_SCENARIO` para selecionar uma
API, mesmo se essas variáveis estiverem configuradas no ambiente de build.

No painel Workers & Pages, crie um projeto Pages conectado a este repositório:

| Campo | Valor |
| --- | --- |
| Ramificação de produção | `main`, após integrar a alteração da demo |
| Predefinição | React (Vite), ou Nenhum com os campos abaixo |
| Diretório raiz | `frontend` |
| Comando da build | `npm run build:demo` |
| Diretório de saída | `dist` |
| Variável de build | `NODE_VERSION=24` |
| Credenciais e variáveis AWS | Nenhuma |

Não configure comando de deploy Wrangler, Functions, banco ou Worker para esta
publicação estática. Use o plano gratuito respeitando os limites vigentes de
build e arquivos. O domínio `pages.dev` fornecido não exige comprar um domínio;
um domínio próprio possui seu custo de registro/renovação separado.

O build gera `_redirects` para as rotas da aplicação e `_headers` com
`connect-src 'none'`: o navegador não deve chamar APIs, AWS ou Ollama pela demo.
O build também falha se incluir os módulos do cliente HTTP ou da sessão da API.
Não habilite Web Analytics, scripts externos ou outras integrações na demo sem
revisar essa política.

Para gerar os arquivos localmente:

```bash
cd frontend
npm ci
npm run build:demo
npm run preview -- --host 127.0.0.1
```

O preview do Vite permite testar a aplicação, mas não aplica automaticamente os
arquivos `_headers`/`_redirects` da Cloudflare. Após publicar, valide na URL gerada
a visão geral, filtros, histórico e acesso direto a `/history`. No navegador,
confirme o aviso de dados simulados e a ausência de chamadas à AWS/API/Ollama.

## Usar dados reais na própria conta

Quem desejar integrar dados reais deve clonar/forkar o repositório e configurar
sua própria instalação. A demo pública não oferece conexão de contas.

1. Siga [setup](setup.md), [configuração](configuration.md) e
   [permissões AWS](aws-permissions.md).
2. Configure as credenciais pela cadeia padrão do Boto3 no ambiente do coletor,
   com a permissão necessária para `ce:GetCostAndUsage`. Não envie credenciais
   ao site da demonstração, ao GitHub ou a variáveis `VITE_*`.
3. Revise [custos](costs-v02.md) e [operação](runbook-v02.md) antes de executar
   qualquer coleta. Os exemplos locais com mocks não precisam de acesso AWS.
4. Para a interface com dados reais, configure a API autenticada conforme
   [o contrato](api-v02.md), use `VITE_DATA_MODE=api` e gere o frontend com
   `npm run build`. O comando `build:demo` sempre mantém a demonstração isolada.
5. Se optar por infraestrutura AWS, siga [implantação e remoção](infrastructure-v02.md).
   Esse procedimento é separado da publicação estática na Cloudflare.

O operador da instalação controla suas credenciais, permissões, agendamentos,
armazenamento e exclusão de recursos, e assume as cobranças dessa instalação.
Nenhum recurso é criado ou removido na AWS ao visitar a demonstração.

## Custos: não confundir hospedagem e consulta

| Parte | Condição |
| --- | --- |
| Demo estática na Cloudflare Pages Free | Dentro das franquias e limites do plano; não consulta AWS |
| API do Cost Explorer | Consulta cobrada pela AWS conforme tabela vigente e número de páginas |
| Lambda, S3, logs e outros serviços da instalação própria | Dependem do uso, da conta e da elegibilidade a créditos/Free Tier |
| Python/API no computador do operador | Usa recursos locais; chamadas AWS continuam sujeitas à cobrança |

Em 01/01/2027, a tabela oficial do Cost Explorer informa US$ 0,01 por requisição
na visão de faturamento principal; cada página é uma requisição. Por exemplo,
uma requisição por dia durante 30 dias resulta em US$ 0,30 somente nessa API,
antes de eventuais créditos e outros serviços. Visões personalizadas e dados
horários podem ter cobranças adicionais. Não há promessa de custo zero para uma
instalação conectada à AWS.

Consulte as fontes oficiais antes de implantar:

- [Preços do AWS Cost Explorer](https://aws.amazon.com/aws-cost-management/aws-cost-explorer/pricing/)
- [Cost Explorer e cobrança por página](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)
- [Preços de arquivos estáticos e Functions no Pages](https://developers.cloudflare.com/pages/functions/pricing/)
- [Limites do Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/)

Migrar a demonstração não encerra recursos anteriores. Para retirar uma versão
antiga da AWS, identifique os recursos efetivamente implantados e preserve o que
for necessário antes de desligar agendamentos ou excluir dados.
