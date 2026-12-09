# Fábrica de software com IA, do zero

Um curso gratuito em 10 passos: do seu primeiro agente de código até uma pequena fábrica de software onde os agentes pegam tarefas, escrevem o código, testam, revisam e fazem o merge com travas.

É pra quem nunca usou um agente de código na vida, e também pra quem já programa com IA e quer chegar no nível de fábrica.

Nunca usou um agente de código? Comece no Passo 1 e siga na ordem. Já usa Claude Code, Codex, Antigravity, Cursor ou Copilot? Pule pro Passo 6.

Todo passo tem as mesmas partes: o objetivo, por que importa, as ações com os prompts e comandos exatos, os arquivos prontos, um autoteste, os erros comuns e as fontes.

Leia aqui, ou jogue este arquivo dentro do seu repo e peça ao seu agente pra te conduzir um passo por vez. Prompts marcados com "(do curso)" são do curso. Todo o resto é citação da fonte linkada.

---

## S1. A escada: do vibe coding até uma fábrica de software

Nível: Mentalidade

**Depois deste passo você consegue** nomear o seu degrau na escada e dizer o que ainda faz na mão.

### Por que importa

- Andrej Karpathy cunhou "vibe coding" em fevereiro de 2025: "Tem um jeito novo de programar que eu chamo de 'vibe coding', em que você se entrega de vez às vibes, abraça os exponenciais e esquece que o código existe." Nas palavras dele: "Não é tão ruim pra projetinho descartável de fim de semana, mas ainda é bem engraçado." ([post](https://x.com/karpathy/status/1886192184808149383))
- Um ano depois, em 4 de fevereiro de 2026, ele [escolheu "engenharia agêntica"](https://x.com/karpathy/status/2019137879310836075) como o nome favorito da versão profissional: os agentes escrevem o código, e você direciona e verifica. No [post de 26 de janeiro de 2026](https://x.com/karpathy/status/2015883857489522876) ele descreveu a mudança de uns 20% de código feito por agente em novembro de 2025 pra uns 80% em dezembro de 2025.
- [Lauren Tan](https://x.com/poteto) (time do GrokBot) sobre a fábrica de software: "Eu penso nisso como uma questão de confiança. Confiança cega não, e sim investir no ambiente dos seus agentes pra você poder confiar que eles vão fazer a coisa certa." (palestra "All Code Is Slop (Except Mine)", 1:23)
- As [boas práticas da Anthropic](https://code.claude.com/docs/en/best-practices) traçam a linha que este curso segue. Pro seu prompt, pro `CLAUDE.md` ou pra uma skill, "não existe *garantia*". Pra "um hook, uma regra de deny ou uma configuração gerenciada. O Claude Code aplica isso toda vez."

### Faça agora

**1.** Ache o seu degrau. **Vibe coding**: você pra de ler o código, e Karpathy guarda isso pra projeto descartável. **Programação com IA**: o agente escreve partes e você revisa tudo, como o nível de "estagiário de código" nos cinco níveis de Dan Shapiro. **Engenharia agêntica**: os agentes escrevem a maior parte do código, e você planeja, direciona e verifica. **Fábrica de software**: tarefas entram, PRs mesclados saem, e o seu trabalho são as checagens em volta da linha de produção.

**2.** Decida o que continua sendo seu. [Simon Willison](https://simonwillison.net/2025/Oct/7/vibe-engineering/) lista: "pesquisar abordagens, decidir a arquitetura de alto nível, escrever especificações, definir critérios de sucesso, desenhar loops agênticos, planejar QA". Anote quais dessas coisas você faz hoje.

**3.** Aprenda a ordem de confiança. Lauren Tan investe em quatro camadas, nesta ordem: (1) o código em si: bom design de API, arquitetura, refatoração; (2) checagens determinísticas: regras de lint, sistemas de tipos, compiladores, testes, que "restringem o que os agentes podem fazer e forçam eles a acertar por padrão"; (3) verificação, em runtime e formal; (4) um pouco de texto por último: regras, skills, AGENTS.md, "as coisas que exigem julgamento."

**4.** Olhe pro destino. A cada release nova, o GrokBot sobe automaticamente um projeto novo no Cursor que "vai fazer fuzzing da aplicação inteira, do build inteiro, e vai achar bugs rodando o app e usando ele como um usuário de verdade", depois abre PRs de correção pra cada bug encontrado e faz o merge sozinho (Lauren Tan, 16:21). Na ponta mais extrema, o [manifesto da StrongDM](https://factory.strongdm.ai/) diz: "Código não deve ser escrito por humanos." e "Código não deve ser revisado por humanos." Dan Shapiro chama esse último nível de dark factory.

**5.** Ajuste a autonomia por tarefa. Na palestra Software 3.0 (junho de 2025), Karpathy descreve autonomia parcial com um controle deslizante: mais liberdade onde a tarefa é simples e de baixo risco, menos onde ela é complexa ou arriscada. Construa um traje do Homem de Ferro que te deixa mais forte, e não um robô que te substitui, e mantenha a IA na coleira ([notas da palestra](https://www.latent.space/p/s3)).

### Arquivos prontos

Nenhum arquivo neste passo. O seu primeiro arquivo vem no Passo 3.

### Confira você mesmo

- Você consegue dizer o seu degrau em uma frase.
- Você consegue listar as quatro camadas de confiança da Lauren Tan na ordem.
- Pra uma regra que importa pra você, consegue dizer se ela é texto (prompt, CLAUDE.md, skill) ou checagem (hook, regra de deny, regra de lint, teste).

### Erros comuns

- Fazer vibe coding em código que importa pra você. Karpathy falava de projetinho descartável de fim de semana.
- Montar a fábrica primeiro. Lauren Tan: "se o seu loop interno de programação produz lixo, automatizar esse loop só produz mais lixo, e você precisa jogar cada vez mais tokens no problema."
- Começar pela ponta extrema. Simon Willison chamou o "Código não deve ser revisado por humanos" da StrongDM de "a mais interessante" das regras deles, e perguntou como isso poderia fazer sentido "quando todo mundo sabe o quanto as LLMs são propensas a cometer erros desumanos". Trate isso como destino, não como primeiro passo.
- Escrever mais texto quando uma checagem resolveria. Texto não dá garantia nenhuma. Hook e teste rodam toda vez.

### Fontes

- [Andrej Karpathy: post do "vibe coding", 2 de fevereiro de 2025](https://x.com/karpathy/status/1886192184808149383)
- [Andrej Karpathy: post da "engenharia agêntica", 4 de fevereiro de 2026](https://x.com/karpathy/status/2019137879310836075)
- [The New Stack: Karpathy batiza a "engenharia agêntica"](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/)
- [Andrej Karpathy: post de 26 de janeiro de 2026](https://x.com/karpathy/status/2015883857489522876)
- [Latent Space: notas sobre a palestra Software 3.0 de Karpathy](https://www.latent.space/p/s3)
- [Analytics India Magazine: reportagem sobre a palestra de Karpathy](https://analyticsindiamag.com/global-tech/2025-is-not-the-year-of-ai-agents/)
- [Lauren Tan: "All Code Is Slop (Except Mine)", palestra na AI Engineer (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [Simon Willison: Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/)
- [Simon Willison sobre os cinco níveis de Dan Shapiro](https://simonwillison.net/2026/Jan/28/the-five-levels/)
- [Dan Shapiro: The Five Levels (repost)](https://werd.io/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- [StrongDM: Software Factory](https://factory.strongdm.ai/)
- [Simon Willison sobre a fábrica de software da StrongDM](https://simonwillison.net/2026/Feb/7/software-factory/)
- [Anthropic: boas práticas pro Claude Code](https://code.claude.com/docs/en/best-practices)
- [Andrej Karpathy, Software Is Changing (Again), 18:22](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1102s)
- [Lauren Tan, All Code Is Slop (Except Mine), 2:03](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=123s)

---

## S2. Configure o seu agente

Nível: Ferramentas

**Depois deste passo você consegue** rodar um agente de código no seu projeto, com o git como rede de segurança.

### Por que importa

- Um agente edita arquivos e roda comandos no seu projeto. Escolha uma ferramenta (Claude Code, Codex, Antigravity, Cursor ou o agente do Copilot) e termine o curso com ela. Os comandos vêm por ferramenta onde eles mudam.
- [Anthropic](https://code.claude.com/docs/en/best-practices): sessões novas no terminal e no VS Code começam em modo automático. Enquanto você aprende, `claude --permission-mode manual` deixa você ver cada edição antes, e `Shift+Tab` alterna os modos de permissão.
- [Boris Cherny](https://github.com/0xquinto/bcherny-claude), que criou o Claude Code, pré-autoriza os comandos seguros com `/permissions` em vez de pular as permissões, então comandos comuns como npm, git e gh não ficam perguntando. Nas palavras dele: "Eu não uso --dangerously-skip-permissions. No lugar, uso /permissions pra pré-autorizar comandos bash comuns que sei que são seguros no meu ambiente" ([post](https://x.com/bcherny/status/2007179854077407667)).
- Faça commit antes do primeiro prompt e depois de cada mudança que você aceitar, pra qualquer passo poder ser desfeito (do curso). Acompanhe o gasto desde o primeiro dia com o [ccusage](https://github.com/ryoppippi/ccusage), que lê o uso do Claude Code e do Codex.

### Faça agora

**1.** Instale o agente que você escolheu.

*Claude Code.* macOS, Linux ou WSL:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

*Claude Code.* macOS com Homebrew:

```bash
brew install --cask claude-code
```

*Claude Code.* Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

*Claude Code.* Windows com winget:

```powershell
winget install Anthropic.ClaudeCode
```

*Codex.* Uma das opções de instalação do [README do Codex](https://github.com/openai/codex):

```bash
npm i -g @openai/codex
```

*Antigravity.* Siga o codelab gratuito do Google, [Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity).

**2.** Ponha o seu projeto no git antes do primeiro prompt. (do curso)

```bash
git init && git add -A && git commit -m "before AI"
```

**3.** Suba o agente dentro da pasta do seu projeto.

*Claude Code.* Comece no modo manual, pra você aprovar cada edição. Depois, `Shift+Tab` alterna os modos de permissão.

```bash
claude --permission-mode manual
```

*Codex.* "Depois é só rodar `codex` pra começar."

```bash
codex
```

**4.** Pré-autorize os comandos seguros que você roda o tempo todo em vez de pular as permissões. Digite estes no chat do Claude Code:

```text
/permissions
/fewer-permission-prompts
```

**5.** Escreva as suas regras de allow e deny num arquivo de settings, pra elas valerem em toda sessão. O exemplo da Anthropic (Arquivos prontos) deixa lint e testes rodarem sem perguntar e impede o agente de ler arquivos `.env`. Arquivo de settings é JSON estrito: um comentário `//` ou uma vírgula sobrando viram erro de sintaxe. *(Claude Code)*

**6.** Depois de cada mudança que você aceitar, revise os trechos e faça o commit. (do curso)

```bash
git add -p && git commit -m "<what this step did>"
```

**7.** Confira o quanto você gasta.

*Claude Code.* Uso por dia, semana, mês, sessão ou janela de cobrança de 5 horas:

```bash
npx ccusage@latest              # All detected sources by day (default)
npx ccusage@latest daily        # All detected sources by day
npx ccusage@latest weekly       # All detected sources by week
npx ccusage@latest monthly      # All detected sources by month
npx ccusage@latest session      # All detected sources by session
npx ccusage@latest blocks       # Claude Code 5-hour billing windows
```

*Codex.* Uso por dia:

```bash
npx ccusage@latest codex daily
```

### Arquivos prontos

**`~/.claude/settings.json (allow and deny)`**. O exemplo da Anthropic, tirado da documentação de settings do Claude Code. Ponha em `.claude/settings.json` pra compartilhar com o seu time pelo repo.

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "permissions": {
    "allow": [
      "Bash(npm run lint)",
      "Bash(npm run test *)"
    ],
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)"
    ]
  }
}
```

### Confira você mesmo

- O seu histórico do git tem um commit "before AI", e depois um commit por mudança aceita.
- No modo manual, o agente perguntou antes da primeira edição.
- Um comando que você pré-autorizou rodou sem perguntar, e todo o resto continua perguntando.
- `npx ccusage@latest` imprime o seu uso por dia.

### Erros comuns

- Pular todas as permissões no primeiro dia. Pré-autorize os comandos seguros com `/permissions`.
- Começar sem git. Sem um commit você não desfaz o que o agente fez.
- Instalar o Claude Code pelo npm. O README diz: "A instalação via npm está descontinuada."
- Testar três ferramentas ao mesmo tempo. Escolha uma e termine o curso com ela.

### Fontes

- [anthropics/claude-code (instalação)](https://github.com/anthropics/claude-code)
- [Anthropic: boas práticas pro Claude Code](https://code.claude.com/docs/en/best-practices)
- [0xquinto/bcherny-claude (recriação comunitária do setup de Boris Cherny)](https://github.com/0xquinto/bcherny-claude)
- [Boris Cherny: thread de 2 de janeiro de 2026](https://x.com/bcherny/status/2007179832300581177)
- [ryoppippi/ccusage](https://github.com/ryoppippi/ccusage)
- [Codelab do Google: Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity)
- [Codelab do Google: Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide)
- [OpenAI: boas práticas do Codex](https://developers.openai.com/codex/learn/best-practices)
- [Boris Cherny: post sobre /permissions](https://x.com/bcherny/status/2007179854077407667)
- [openai/codex (instalação)](https://github.com/openai/codex)
- [Anthropic: settings do Claude Code](https://code.claude.com/docs/en/settings)
- [Tech With Tim, Claude Code Full Tutorial for Beginners, 1:10](https://www.youtube.com/watch?v=ntDIxaeo3Wg&t=70s)
- [Tech With Tim, Claude Code Full Tutorial for Beginners, 10:13](https://www.youtube.com/watch?v=ntDIxaeo3Wg&t=613s)

---

