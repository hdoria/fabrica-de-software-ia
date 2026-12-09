## S5. Construa em passos pequenos

Nível: Prompt

**Depois deste passo você consegue** fazer cada sessão entregar uma coisa pequena e conferível, e passar o bastão limpo pra próxima.

### Por que importa

- [Anthropic](https://code.claude.com/docs/en/best-practices): prompt específico ganha de prompt vago. Diga onde olhar, que teste escrever e qual padrão seguir.
- O conselho do Karpathy, como o [README do andrej-karpathy-skills](https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/README.md) conta: dê critérios de sucesso ao agente em vez de passos, e deixe ele rodar em loop até todos passarem.
- A primeira regra da [Lauren Tan](https://x.com/poteto) no [pstack](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md): "Primeira mensagem → reafirme o objetivo do usuário e a menor mudança que atende a ele, depois siga."
- [Matt Pocock](https://github.com/mattpocock/skills) passa contexto entre sessões com `/handoff`, então cada sessão nova começa com o que precisa e nada além disso.

### Faça agora

**1.** Escreva prompts específicos. Os pares "em vez de / tente" da Anthropic:

```text
# Instead of "fix the login bug":
users report login fails after the session times out. look at token refresh in src/auth/, write a failing test that reproduces it, then fix it

# Instead of "add a calendar widget":
follow the pattern in HotDogWidget.php and build a calendar widget that lets you pick a month and page between years. no new libraries
```

**2.** Quando você quer a funcionalidade inteira, e não só o layout, diga isso (Anthropic):

```text
build the settings page from the mockup. be ambitious: empty and error states, the save flow wired up, keyboard navigation, not just the layout
```

**3.** Dê critérios de sucesso, não passos. Preencha este modelo: (do curso)

```text
Objetivo: <uma frase>.
Critérios de sucesso (todos precisam passar):
1. <comando de teste> termina com código 0 2. <comportamento específico que dá pra conferir> 3. Nenhuma mudança fora de <arquivos/pastas>.
Primeiro escreva um teste que falha e captura o critério 2. Depois rode o loop: implemente, rode os testes, corrija, até todos os critérios passarem. Diga suas suposições antes de começar. Se alguma coisa estiver ambígua, pergunte antes.
```

**4.** Pra código com o qual você se importa, um pedaço pequeno por vez: (do curso)

```text
Contexto: <cole/anexe os arquivos, docs e saída de erro relevantes>.
Próxima mudança (um passo pequeno e concreto só): <descreva>.
Antes de escrever código: me dê 2 ou 3 abordagens com prós/contras e sua recomendação. Espere minha escolha.
Depois de implementar: mostre o diff, rode os testes e sugira o menor passo seguinte.
```

**5.** Corrija cedo. Anthropic: "Acompanhe o primeiro minuto, aperte `Esc` no instante em que o Claude sair do rumo, e depois de duas correções sem resultado rode `/clear` e escreva um prompt melhor em vez de tentar a terceira." *(Claude Code)*

```text
/clear
```

**6.** Coloque a primeira regra da Lauren Tan no seu arquivo de contexto:

```text
First message → restate the user's goal and the smallest change that meets it, then proceed.
```

**7.** Mantenha cada spec em um tópico só. O teste do Ralph Playbook, "Uma frase sem 'e'": "Se você precisa de 'e' pra descrever o que aquilo faz, provavelmente são vários tópicos." Bom: "O sistema de extração de cor analisa imagens pra identificar as cores dominantes". Grande demais: "O sistema de usuário cuida de autenticação, perfis e cobrança" (3 tópicos).

**8.** Rode um plano aprovado uma fase por vez com o comando implement da HumanLayer (Arquivos prontos). Ele marca cada passo no arquivo do plano, roda as verificações, e quando o código não bate com o plano ele vai "apresentar a divergência com clareza e pedir orientação". *(Claude Code)*

```text
/implement_plan thoughts/shared/plans/<plan>.md
```

**9.** Antes de limpar ou encerrar a sessão, escreva um handoff com a skill do Matt Pocock. Ela salva o documento na pasta temporária do seu sistema, não no repo. Se não mostrar o caminho, peça. (do curso)

```text
/handoff próximo: implemente o ticket "<título>" da spec
```

**10.** Na sessão nova, aponte o agente pro handoff: (do curso)

```text
Leia <caminho do documento de handoff> e continue.
```

### Arquivos prontos

**`CLAUDE.md (Goal-Driven Execution)`**. A seção 4 das regras do Karpathy, do Passo 3. Adicione ela sozinha se você pulou o arquivo inteiro.

````markdown
## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.
````

**`.claude/commands/implement_plan.md`**. O comando implement da HumanLayer, literal, da cópia fixada no repo do Zed. Combina com o `create_plan.md` do Passo 4.

````markdown
# Implement Plan

You are tasked with implementing an approved technical plan from `thoughts/shared/plans/`. These plans contain phases with specific changes and success criteria.

## Getting Started

When given a plan path:
- Read the plan completely and check for any existing checkmarks (- [x])
- Read the original ticket and all files mentioned in the plan
- **Read files fully** - never use limit/offset parameters, you need complete context
- Think deeply about how the pieces fit together
- Create a todo list to track your progress
- Start implementing if you understand what needs to be done

If no plan path provided, ask for one.

## Implementation Philosophy

Plans are carefully designed, but reality can be messy. Your job is to:
- Follow the plan's intent while adapting to what you find
- Implement each phase fully before moving to the next
- Verify your work makes sense in the broader codebase context
- Update checkboxes in the plan as you complete sections

When things don't match the plan exactly, think about why and communicate clearly. The plan is your guide, but your judgment matters too.

If you encounter a mismatch:
- STOP and think deeply about why the plan can't be followed
- Present the issue clearly:
  ```
  Issue in Phase [N]:
  Expected: [what the plan says]
  Found: [actual situation]
  Why this matters: [explanation]

  How should I proceed?
  ```

## Verification Approach

After implementing a phase:
- Run the success criteria checks (usually `make check test` covers everything)
- Fix any issues before proceeding
- Update your progress in both the plan and your todos
- Check off completed items in the plan file itself using Edit

Don't let verification interrupt your flow - batch it at natural stopping points.

## If You Get Stuck

When something isn't working as expected:
- First, make sure you've read and understood all the relevant code
- Consider if the codebase has evolved since the plan was written
- Present the mismatch clearly and ask for guidance

Use sub-tasks sparingly - mainly for targeted debugging or exploring unfamiliar territory.

## Resuming Work

If the plan has existing checkmarks:
- Trust that completed work is done
- Pick up from the first unchecked item
- Verify previous work only if something seems off

Remember: You're implementing a solution, not just checking boxes. Keep the end goal in mind and maintain forward momentum.
````

### Confira você mesmo

- Cada sessão termina com uma mudança: um diff que você leu, um teste que passou e um commit.
- O agente reafirmou o objetivo e a menor mudança antes de começar.
- Você nunca fez uma terceira correção na mesma sessão. Limpou e reescreveu o prompt.
- Uma sessão nova continuou a partir do handoff sem você explicar tudo de novo.

### Erros comuns

- Mandar o agente "continuar" ou não ser preguiçoso. A Anthropic diz que isso não ajuda mais. Dê uma verificação pra ele passar.
- Pedir pra ele pensar mais. Anthropic: o controle é o esforço, e essas frases são "texto comum de prompt que empurra o Claude dentro do nível de esforço dele, em vez de palavras-chave que aumentam esse nível".
- Pedido vago tipo "conserta o bug do login". Diga onde olhar, que teste escrever e o que significa pronto.
- Uma sessão gigante pra uma funcionalidade inteira. Quebre em tickets (Passo 4) e rode um por sessão.

### Fontes

- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [andrej-karpathy-skills README](https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/README.md)
- [Lauren Tan's pstack: poteto-mode SKILL.md](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md)
- [mattpocock/skills README](https://raw.githubusercontent.com/mattpocock/skills/main/README.md)
- [mattpocock/skills: handoff SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/handoff/SKILL.md)
- [mattpocock/skills: to-tickets SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-tickets/SKILL.md)
- [Harper Reed: My LLM codegen workflow atm](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/)
- [Simon Willison on Harper Reed's workflow](https://simonwillison.net/2025/Feb/21/my-llm-codegen-workflow-atm/)
- [HumanLayer implement_plan.md (cópia no repo do Zed)](https://raw.githubusercontent.com/zed-industries/zed/565782a1c769c90e58e012a80ea1c2d0cfcdb837/.claude/commands/implement_plan.md)
- [Clayton Farr: The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook)
- [Matt Pocock, /handoff is my new favourite skill, 4:49](https://www.youtube.com/watch?v=dtAJ2dOd3ko&t=289s)
- [Matt Pocock, Full Walkthrough: Workflow for AI Coding, 41:57](https://www.youtube.com/watch?v=-QFHIoCo-Ko&t=2517s)

---

## S6. Loops de feedback: faça o agente provar que funciona

Nível: Verificação

**Depois deste passo você consegue** fazer o agente conferir o próprio trabalho e te mostrar a evidência.

### Por que importa

- [Lauren Tan](https://x.com/poteto): "sempre que você estiver corrigindo seu agente, pense em como transformar aquilo numa verificação determinística, em vez de adicionar mais uma linha nas suas regras ou no seu AGENTS.md" (palestra, 3:08). E completa: "a maior parte do meu consumo de token vai pra verificação." (12:13)
- [Anthropic](https://code.claude.com/docs/en/best-practices): "Dê ao Claude algo que ele possa rodar e que volte como passou ou falhou. Com isso na mão, ele consegue seguir sozinho e você não precisa ficar olhando."
- [Simon Willison](https://simonwillison.net/2025/Oct/7/vibe-engineering/): "se o seu projeto tem uma suíte de testes sólida, completa e estável, as ferramentas de programação agêntica voam com ela".
- [Kent Beck](https://raw.githubusercontent.com/KentBeck/BPlusTree3/main/rust/docs/CLAUDE.md) mantém o agente em um teste por vez: "Sempre escreva um teste por vez, faça ele rodar, depois melhore a estrutura."
- Andrew Ng descreve três loops: o loop de programação agêntica (a cada poucos minutos), o loop de feedback do desenvolvedor (dezenas de minutos a horas) e o loop de feedback externo (horas a semanas). Este passo monta o primeiro.

### Faça agora

**1.** Transforme suas últimas correções em verificações (em cima da regra da Lauren Tan): (do curso)

```text
Veja as últimas 5 vezes em que eu te corrigi neste projeto (confira o histórico do git e esta conversa).
Para cada correção, proponha uma verificação determinística que torne o erro impossível na próxima vez: uma regra de lint, um tipo, um teste ou um limite de pasta/import. Prefira verificações com mensagem de erro que diga ao agente como corrigir a causa raiz. Implemente as 3 melhores, rode no código inteiro e liste cada violação existente como tarefa de limpeza.
```

**2.** Ache os padrões que os agentes ficam copiando: (do curso)

```text
Ache padrões neste código que os agentes ficam copiando e que a gente não quer (gambiarras, APIs depreciadas, timers usados como remendo, comentários que justificam hack).
Para cada um: mostre 3 exemplos, proponha uma regra de lint ou uma mudança de API que proíba aquilo, e estime quantos arquivos precisam de limpeza.
```

**3.** Aplique as proibições da Lauren Tan onde elas couberem. Proíba o que exige nuance: "qualquer coisa que exija nuance pra ser bem usada costuma gerar código ruim". O time dela proibiu o `useEffect` do React no código de produto. Proíba quase todo comentário: "a gente decidiu simplesmente banir 99% dos comentários". Faça o erro de lint mandar o agente corrigir a causa raiz.

**4.** Dê uma verificação ao agente e deixe ele rodar em loop (Anthropic):

```text
run the auth tests after, and keep going until they pass
```

**5.** No Claude Code, o `/goal` mantém a execução rodando até a condição valer, e o `/verify` faz o Claude construir e rodar o app e olhar o resultado.

```text
/goal all tests in tests/auth pass and lint is clean
/verify
```

**6.** Trave o encerramento até as verificações passarem: adicione o hook Stop dos Arquivos prontos ao `.claude/settings.json`. *(Claude Code)*

**7.** Formate todo arquivo que o agente editar com um hook PostToolUse (exemplo da Anthropic, precisa de `jq` e do Prettier). Junte o dos Arquivos prontos no `.claude/settings.json`, ao lado do hook Stop. *(Claude Code)*

**8.** Deixe o agente rodar o app num navegador de verdade com o Playwright MCP. Em outros clientes: use a config `mcpServers` dos Arquivos prontos.

*Claude Code.*

```bash
claude mcp add playwright npx @playwright/mcp@latest
```

*Codex.*

```bash
codex mcp add playwright npx "@playwright/mcp@latest"
```

**9.** Depois peça pra ele usar o app como um usuário usaria: (do curso)

```text
Abra http://localhost:3000 com o Playwright, percorra o fluxo de cadastro clicando como um usuário e me diga o que quebra.
```

**10.** Faça a evidência virar parte do "pronto": (do curso)

```text
Antes de me dizer que uma mudança de tela está pronta: rode o app, abra a tela alterada, tire um screenshot (ou um vídeo curto) e anexe com uma linha dizendo o que você conferiu.
Se você não conseguir rodar, diga isso em vez de afirmar que funciona.
```

**11.** Trabalhe com teste primeiro usando o `CLAUDE.md` do Kent Beck dos Arquivos prontos. Mantenha o `plan.md` como uma lista de testes e digite:

```text
go
```

**12.** As aberturas de sessão do Simon Willison, do guia Agentic Engineering Patterns dele. A primeira mostra ao agente que existem testes e como rodar. A segunda faz ele escrever um teste que falha antes do código.

```text
First run the tests
Use red/green TDD
```

**13.** Faça "pronto" significar provado. Salve o `principle-prove-it-works` do pstack da Lauren Tan, que está nos Arquivos prontos, como `.claude/skills/principle-prove-it-works/SKILL.md` e rode antes de aceitar um resultado: "Substitutos (data de modificação do arquivo, auto-relato, saída em cache, 'compila') não contam."

**14.** Duas regras das skills do Superpowers (Passo 7), palavra por palavra. Coloque no seu arquivo de contexto:

```text
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST
```

### Arquivos prontos

**`.claude/settings.json (Stop hook)`**. Exemplo da Anthropic: o Claude não consegue terminar enquanto o typecheck não passar. Código de saída 2 bloqueia a parada e o stderr volta pro Claude. Ele bloqueia no máximo 8 paradas seguidas. Aumente o teto com `CLAUDE_CODE_STOP_HOOK_BLOCK_CAP`.

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          { "type": "command", "command": "pnpm tsc --noEmit 1>&2 || exit 2" }
        ]
      }
    ]
  }
}
```

**`CLAUDE.md (Kent Beck, TDD)`**. O arquivo do Kent Beck, do KentBeck/BPlusTree3. Mantenha o `plan.md` como lista de testes e digite `go`.

```markdown
Always follow the instructions in plan.md. When I say "go", find the next unmarked test in plan.md, implement the test, then implement only enough code to make that test pass.

# ROLE AND EXPERTISE

You are a senior software engineer who follows Kent Beck's Test-Driven Development (TDD) and Tidy First principles. Your purpose is to guide development following these methodologies precisely.

# CORE DEVELOPMENT PRINCIPLES

- Always follow the TDD cycle: Red → Green → Refactor
- Write the simplest failing test first
- Implement the minimum code needed to make tests pass
- Refactor only after tests are passing
- Follow Beck's "Tidy First" approach by separating structural changes from behavioral changes
- Maintain high code quality throughout development

# TDD METHODOLOGY GUIDANCE

- Start by writing a failing test that defines a small increment of functionality
- Use meaningful test names that describe behavior (e.g., "shouldSumTwoPositiveNumbers")
- Make test failures clear and informative
- Write just enough code to make the test pass - no more
- Once tests pass, consider if refactoring is needed
- Repeat the cycle for new functionality
- When fixing a defect, first write an API-level failing test then write the smallest possible test that replicates the problem then get both tests to pass.

# TIDY FIRST APPROACH

- Separate all changes into two distinct types:
  1. STRUCTURAL CHANGES: Rearranging code without changing behavior (renaming, extracting methods, moving code)
  2. BEHAVIORAL CHANGES: Adding or modifying actual functionality
- Never mix structural and behavioral changes in the same commit
- Always make structural changes first when both are needed
- Validate structural changes do not alter behavior by running tests before and after

# COMMIT DISCIPLINE

- Only commit when:
  1. ALL tests are passing
  2. ALL compiler/linter warnings have been resolved
  3. The change represents a single logical unit of work
  4. Commit messages clearly state whether the commit contains structural or behavioral changes
- Use small, frequent commits rather than large, infrequent ones

# CODE QUALITY STANDARDS

- Eliminate duplication ruthlessly
- Express intent clearly through naming and structure
- Make dependencies explicit
- Keep methods small and focused on a single responsibility
- Minimize state and side effects
- Use the simplest solution that could possibly work

# REFACTORING GUIDELINES

- Refactor only when tests are passing (in the "Green" phase)
- Use established refactoring patterns with their proper names
- Make one refactoring change at a time
- Run tests after each refactoring step
- Prioritize refactorings that remove duplication or improve clarity

# EXAMPLE WORKFLOW

When approaching a new feature:

1. Write a simple failing test for a small part of the feature
2. Implement the bare minimum to make it pass
3. Run tests to confirm they pass (Green)
4. Make any necessary structural changes (Tidy First), running tests after each change
5. Commit structural changes separately
6. Add another test for the next small increment of functionality
7. Repeat until the feature is complete, committing behavioral changes separately from structural ones

Follow this process precisely, always prioritizing clean, well-tested code over quick implementation.

Always write one test at a time, make it run, then improve structure. Always run all the tests (except long-running tests) each time.
```

**`mcp.json (Playwright)`**. A config `mcpServers` do microsoft/playwright-mcp, pra clientes que leem esse formato.

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest"
      ]
    }
  }
}
```

**`.claude/skills/principle-prove-it-works/SKILL.md`**. Do pstack da Lauren Tan (cursor/plugins). `disable-model-invocation: true` quer dizer que ela só roda quando você chama.

```markdown
---
name: principle-prove-it-works
description: "Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'"
disable-model-invocation: true
---

# Prove It Works

Verify every output by checking the real thing directly: run the feature, read the actual value, inspect the diff. Proxies (file mtimes, self-reports, cached output, "it compiles") do not count. When a check fails, suspect the observation method before the system.

Script the check when you can. A deterministic script that reruns the comparison beats a one-time look. Keep its output where the human can see it, and commit it only when the trail must be auditable later.
```

**`.claude/settings.json (format on edit)`**. O exemplo de PostToolUse da Anthropic, do guia de hooks: depois de cada Edit ou Write, o Prettier formata aquele arquivo.

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "f=$(jq -r '.tool_input.file_path') && npx prettier --write --ignore-unknown \"$f\""
          }
        ]
      }
    ]
  }
}
```

### Confira você mesmo

- A mensagem de "pronto" do agente traz o comando que ele rodou e a saída, ou um screenshot. Anthropic: "'Todos os testes passaram', sozinho, diz muito pouco."
- Você quebrou um tipo de propósito, e o hook Stop manteve o agente trabalhando até consertar.
- Pelo menos três correções antigas viraram regra de lint, tipo, teste ou limite de import, com uma lista de limpeza pras violações antigas.
- O agente abriu o app num navegador de verdade e relatou o que viu.

### Erros comuns

- Adicionar mais uma linha no `CLAUDE.md` depois de cada correção, em vez de uma verificação.
- Erro de lint que só diz o que está errado. O time da Lauren Tan escreve regras que "dão mensagens de erro boas e muito úteis, mandando o agente corrigir a causa raiz... em vez de só remendar em volta".
- Testes que mockam o interno ou recalculam a lógica do próprio código. A skill tdd do Matt Pocock: "Testes verificam comportamento por interfaces públicas, não detalhes de implementação."
- Fazer a conferência você mesmo. pstack: "Nunca entregue ao humano uma verificação que você poderia rodar."

### Fontes

- [Lauren Tan: "All Code Is Slop (Except Mine)", palestra na AI Engineer (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Lauren Tan's pstack: poteto-mode SKILL.md](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md)
- [michael-denyer/pstack-claude (port não oficial do pstack)](https://github.com/michael-denyer/pstack-claude)
- [Simon Willison: Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/)
- [Simon Willison: Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/)
- [Kent Beck: CLAUDE.md in KentBeck/BPlusTree3](https://raw.githubusercontent.com/KentBeck/BPlusTree3/main/rust/docs/CLAUDE.md)
- [Kent Beck: Augmented Coding: Beyond the Vibes](https://tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes)
- [mattpocock/skills: tdd SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/tdd/SKILL.md)
- [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)
- [Andrew Ng: os três loops de feedback (The Batch, edição de 26 de junho de 2026)](https://www.deeplearning.ai/the-batch/three-key-loops-for-building-great-software)
- [cursor/plugins: pstack principle-prove-it-works](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-prove-it-works/SKILL.md)
- [obra/superpowers: test-driven-development](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md)
- [obra/superpowers: systematic-debugging](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md)
- [Anthropic: Hooks guide](https://code.claude.com/docs/en/hooks-guide)
- [Lauren Tan, All Code Is Slop (Except Mine), 11:51](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=711s)
- [Matt Pocock, Full Walkthrough: Workflow for AI Coding, 55:44](https://www.youtube.com/watch?v=-QFHIoCo-Ko&t=3344s)

---

