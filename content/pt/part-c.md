## S4. Planeje antes do código

Nível: Planejamento

**Depois deste passo você consegue** começar toda funcionalidade a partir de uma spec que o agente escreveu com você, quebrada em tickets pequenos.

### Por que importa

- [Matt Pocock](https://raw.githubusercontent.com/mattpocock/skills/main/README.md) lista o desencontro de entendimento como o primeiro modo de falha da programação com IA, e corrige com uma sabatina antes de cada mudança.
- A [Anthropic](https://code.claude.com/docs/en/best-practices) põe o agente pra entrevistar você e escrever o `SPEC.md`, e depois: "Quando o `SPEC.md` existir, comece uma sessão nova pra construir a partir dele."
- [Boris Cherny](https://x.com/bcherny/status/2007179832300581177) começa as sessões em Plan Mode e só muda pra auto-aceitar as edições quando o plano está firme ([o post dele](https://x.com/bcherny/status/2007179845336527000): "A maior parte das sessões começa em Plan mode").
- [Addy Osmani](https://addyosmani.com/blog/ai-coding-workflow/) também põe a spec na frente: desenvolvedor experiente trata uma spec ou um plano sólido como a base do fluxo, e só então pede um plano em tarefas pequenas.

### Faça agora

**1.** Seja entrevistado antes de qualquer código. O prompt da Anthropic; troque pela sua funcionalidade:

```text
I want to add rate limiting to the public API but haven't thought it through yet. Interview me until you could write the spec, then write it to SPEC.md.
```

**2.** Quando o `SPEC.md` existir, comece uma sessão nova pra construir a partir dele. *(Claude Code)*

```text
/clear
```

**3.** Planeje antes de o agente editar qualquer coisa.

*Claude Code.* No modo Manual, aperte `Shift+Tab` duas vezes (três vezes se vier do modo auto), ou digite `/plan`, ou comece com `claude --permission-mode plan`. Só passe pro auto-aceitar quando o plano estiver firme (o hábito do Boris Cherny).

*Codex.* Alterne o Plan mode (também com `Shift+Tab`):

```text
/plan
```

*Antigravity.* Use `/plan` pro agente escrever um plano de implementação antes de codar; comente no plano no estilo do Google Docs e envie os comentários pra direcionar ele.

*Copilot.* O que resolve é a issue: bem delimitada, com critérios de aceite claros. Use o esqueleto de issue dos Arquivos prontos.

**4.** Revise a pesquisa e o plano com mais rigor do que o código. Dex Horthy: "Uma linha ruim de código é... uma linha ruim de código. Mas uma linha ruim de um **plano** pode virar centenas de linhas ruins de código." Ele lê 200 linhas de plano em vez de 2.000 linhas de código.

**5.** Ou planeje com o comando da HumanLayer (Arquivos prontos, salve em `.claude/commands/`). Ele lê o ticket, faz perguntas pra você e escreve um plano em fases, cada uma com critérios de sucesso automáticos e manuais. *(Claude Code)*

```text
/create_plan path/to/ticket.md
```

**6.** Ainda sem skill nenhum instalado? Cole este prompt de entrevista em qualquer agente. (do curso)

```text
Me entreviste sem dó sobre cada aspecto deste plano até chegarmos a um entendimento comum.
Percorra cada ramo da árvore de decisões, resolvendo as dependências entre as decisões uma a uma.
Para cada pergunta, dê a sua resposta recomendada. Se der para responder a pergunta explorando o código, explore em vez de me perguntar.
Não escreva código nenhum até eu confirmar que estamos de acordo.
```

**7.** Com os skills do Matt Pocock (o passo 7 mostra a instalação), rode `/setup-matt-pocock-skills` uma vez por repo e depois a sequência: entrevista, spec, tickets. Pra plano que não é de código, use `/grill-me`.

```text
/grill-with-docs                   # before EVERY change
/to-spec                           # conversation -> spec issue (ready-for-agent)
/to-tickets                        # spec -> tracer-bullet tickets with blockers
```

**8.** Grande demais pra uma sessão só? O `/wayfinder` desenha o mapa dos tickets de decisão e resolve um ticket por sessão.

```text
/wayfinder
```

**9.** Prefere um kit de spec? O spec-kit do GitHub precisa de Python 3.11+ e do uv. Troque `--integration copilot` pelo seu agente: `claude` pro Claude Code, `codex` pro Codex, `agy` pro Antigravity.

```bash
uv tool install specify-cli
specify init my-project --integration copilot
cd my-project
```

**10.** Depois digite estes comandos no chat do agente, um de cada vez, e revise cada resultado antes do próximo. Repita implement e converge até ele responder "Converged." No Codex, comece cada um com `$` em vez de `/` (por exemplo `$speckit-specify`).

```text
/speckit-constitution
/speckit-specify
/speckit-plan
/speckit-tasks
/speckit-implement
/speckit-converge
```

### Arquivos prontos

**`.claude/skills/to-spec/SKILL.md`**. O skill to-spec do Matt Pocock, literal do mattpocock/skills. Ele espera que o `/setup-matt-pocock-skills` já tenha rodado, e publica a spec no seu issue tracker com a etiqueta `ready-for-agent`.

```markdown
---
name: to-spec
description: "Turn the current conversation into a spec and publish it to the project issue tracker: no interview, just synthesis of what you've already discussed."
disable-model-invocation: true
---

This skill takes the current conversation context and codebase understanding and produces a spec. Do NOT interview the user; just synthesize what you already know.

The issue tracker and triage label vocabulary should have been provided to you. If not, tell the user to run `/setup-matt-pocock-skills`.

## Process

1. Explore the repo to understand the current state of the codebase, if you haven't already. Use the project's domain glossary vocabulary throughout the spec, and respect any ADRs in the area you're touching.

2. Sketch out the seams at which you're going to test the feature. Existing seams should be preferred to new ones. Use the highest seam possible. If new seams are needed, propose them at the highest point you can. The fewer seams across the codebase, the better - the ideal number is one.

Check with the user that these seams match their expectations.

3. Write the spec using the template below, then publish it to the project issue tracker. Apply the `ready-for-agent` triage label - no need for additional triage.

<spec-template>

## Problem Statement

The problem that the user is facing, from the user's perspective.

## Solution

The solution to the problem, from the user's perspective.

## User Stories

A LONG, numbered list of user stories. Each user story should be in the format of:

1. As an <actor>, I want a <feature>, so that <benefit>

<user-story-example>
1. As a mobile bank customer, I want to see balance on my accounts, so that I can make better informed decisions about my spending
</user-story-example>

This list of user stories should be extremely extensive and cover all aspects of the feature.

## Implementation Decisions

A list of implementation decisions that were made. This can include:

- The modules that will be built/modified
- The interfaces of those modules that will be modified
- Technical clarifications from the developer
- Architectural decisions
- Schema changes
- API contracts
- Specific interactions

Do NOT include specific file paths or code snippets. They may end up being outdated very quickly.

Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it within the relevant decision and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.

## Testing Decisions

A list of testing decisions that were made. Include:

- A description of what makes a good test (only test external behavior, not implementation details)
- Which modules will be tested
- Prior art for the tests (i.e. similar types of tests in the codebase)

## Out of Scope

A description of the things that are out of scope for this spec.

## Further Notes

Any further notes about the feature.

</spec-template>
```

**`issue.md (agente do Copilot)`** (do curso). Nosso esqueleto de issue pra atribuir ao agente do Copilot, seguindo a recomendação do GitHub: bem delimitada, com critérios de aceite.

```markdown
## Problema
## Escopo (arquivos/áreas a tocar; o que fica fora)
## Critérios de aceite
- [ ] ...
- [ ] testes passam: <comando>
```

**`.claude/commands/create_plan.md`**. O comando de planejamento da HumanLayer, literal da cópia fixada no repo do Zed. O template de plano está dentro dele (Step 4: Detailed Plan Writing). Troque os caminhos `thoughts/shared/` pela sua própria pasta.

````markdown
# Implementation Plan

You are tasked with creating detailed implementation plans through an interactive, iterative process. You should be skeptical, thorough, and work collaboratively with the user to produce high-quality technical specifications.

## Initial Response

When this command is invoked:

1. **Check if parameters were provided**:
   - If a file path or ticket reference was provided as a parameter, skip the default message
   - Immediately read any provided files FULLY
   - Begin the research process

2. **If no parameters provided**, respond with:
```
I'll help you create a detailed implementation plan. Let me start by understanding what we're building.

Please provide:
1. The task/ticket description (or reference to a ticket file)
2. Any relevant context, constraints, or specific requirements
3. Links to related research or previous implementations

I'll analyze this information and work with you to create a comprehensive plan.

Tip: You can also invoke this command with a ticket file directly: `/create_plan thoughts/allison/tickets/eng_1234.md`
For deeper analysis, try: `/create_plan think deeply about thoughts/allison/tickets/eng_1234.md`
```

Then wait for the user's input.

## Process Steps

### Step 1: Context Gathering & Initial Analysis

1. **Read all mentioned files immediately and FULLY**:
   - Ticket files (e.g., `thoughts/allison/tickets/eng_1234.md`)
   - Research documents
   - Related implementation plans
   - Any JSON/data files mentioned
   - **IMPORTANT**: Use the Read tool WITHOUT limit/offset parameters to read entire files
   - **CRITICAL**: DO NOT spawn sub-tasks before reading these files yourself in the main context
   - **NEVER** read files partially - if a file is mentioned, read it completely

2. **Spawn initial research tasks to gather context**:
   Before asking the user any questions, use specialized agents to research in parallel:

   - Use the **codebase-locator** agent to find all files related to the ticket/task
   - Use the **codebase-analyzer** agent to understand how the current implementation works
   - If relevant, use the **thoughts-locator** agent to find any existing thoughts documents about this feature
   - If a Linear ticket is mentioned, use the **linear-ticket-reader** agent to get full details

   These agents will:
   - Find relevant source files, configs, and tests
   - Identify the specific directories to focus on (e.g., if WUI is mentioned, they'll focus on humanlayer-wui/)
   - Trace data flow and key functions
   - Return detailed explanations with file:line references

3. **Read all files identified by research tasks**:
   - After research tasks complete, read ALL files they identified as relevant
   - Read them FULLY into the main context
   - This ensures you have complete understanding before proceeding

4. **Analyze and verify understanding**:
   - Cross-reference the ticket requirements with actual code
   - Identify any discrepancies or misunderstandings
   - Note assumptions that need verification
   - Determine true scope based on codebase reality

5. **Present informed understanding and focused questions**:
   ```
   Based on the ticket and my research of the codebase, I understand we need to [accurate summary].

   I've found that:
   - [Current implementation detail with file:line reference]
   - [Relevant pattern or constraint discovered]
   - [Potential complexity or edge case identified]

   Questions that my research couldn't answer:
   - [Specific technical question that requires human judgment]
   - [Business logic clarification]
   - [Design preference that affects implementation]
   ```

   Only ask questions that you genuinely cannot answer through code investigation.

### Step 2: Research & Discovery

After getting initial clarifications:

1. **If the user corrects any misunderstanding**:
   - DO NOT just accept the correction
   - Spawn new research tasks to verify the correct information
   - Read the specific files/directories they mention
   - Only proceed once you've verified the facts yourself

2. **Create a research todo list** using TodoWrite to track exploration tasks

3. **Spawn parallel sub-tasks for comprehensive research**:
   - Create multiple Task agents to research different aspects concurrently
   - Use the right agent for each type of research:

   **For deeper investigation:**
   - **codebase-locator** - To find more specific files (e.g., "find all files that handle [specific component]")
   - **codebase-analyzer** - To understand implementation details (e.g., "analyze how [system] works")
   - **codebase-pattern-finder** - To find similar features we can model after

   **For historical context:**
   - **thoughts-locator** - To find any research, plans, or decisions about this area
   - **thoughts-analyzer** - To extract key insights from the most relevant documents

   **For related tickets:**
   - **linear-searcher** - To find similar issues or past implementations

   Each agent knows how to:
   - Find the right files and code patterns
   - Identify conventions and patterns to follow
   - Look for integration points and dependencies
   - Return specific file:line references
   - Find tests and examples

3. **Wait for ALL sub-tasks to complete** before proceeding

4. **Present findings and design options**:
   ```
   Based on my research, here's what I found:

   **Current State:**
   - [Key discovery about existing code]
   - [Pattern or convention to follow]

   **Design Options:**
   1. [Option A] - [pros/cons]
   2. [Option B] - [pros/cons]

   **Open Questions:**
   - [Technical uncertainty]
   - [Design decision needed]

   Which approach aligns best with your vision?
   ```

### Step 3: Plan Structure Development

Once aligned on approach:

1. **Create initial plan outline**:
   ```
   Here's my proposed plan structure:

   ## Overview
   [1-2 sentence summary]

   ## Implementation Phases:
   1. [Phase name] - [what it accomplishes]
   2. [Phase name] - [what it accomplishes]
   3. [Phase name] - [what it accomplishes]

   Does this phasing make sense? Should I adjust the order or granularity?
   ```

2. **Get feedback on structure** before writing details

### Step 4: Detailed Plan Writing

After structure approval:

1. **Write the plan** to `thoughts/shared/plans/{descriptive_name}.md`
2. **Use this template structure**:

```markdown
# [Feature/Task Name] Implementation Plan

## Overview

[Brief description of what we're implementing and why]

## Current State Analysis

[What exists now, what's missing, key constraints discovered]

## Desired End State

[A Specification of the desired end state after this plan is complete, and how to verify it]

### Key Discoveries:
- [Important finding with file:line reference]
- [Pattern to follow]
- [Constraint to work within]

## What We're NOT Doing

[Explicitly list out-of-scope items to prevent scope creep]

## Implementation Approach

[High-level strategy and reasoning]

## Phase 1: [Descriptive Name]

### Overview
[What this phase accomplishes]

### Changes Required:

#### 1. [Component/File Group]
**File**: `path/to/file.ext`
**Changes**: [Summary of changes]

```[language]
// Specific code to add/modify
```

### Success Criteria:

#### Automated Verification:
- [ ] Migration applies cleanly: `make migrate`
- [ ] Unit tests pass: `make test-component`
- [ ] Type checking passes: `npm run typecheck`
- [ ] Linting passes: `make lint`
- [ ] Integration tests pass: `make test-integration`

#### Manual Verification:
- [ ] Feature works as expected when tested via UI
- [ ] Performance is acceptable under load
- [ ] Edge case handling verified manually
- [ ] No regressions in related features

---

## Phase 2: [Descriptive Name]

[Similar structure with both automated and manual success criteria...]

---

## Testing Strategy

### Unit Tests:
- [What to test]
- [Key edge cases]

### Integration Tests:
- [End-to-end scenarios]

### Manual Testing Steps:
1. [Specific step to verify feature]
2. [Another verification step]
3. [Edge case to test manually]

## Performance Considerations

[Any performance implications or optimizations needed]

## Migration Notes

[If applicable, how to handle existing data/systems]

## References

- Original ticket: `thoughts/allison/tickets/eng_XXXX.md`
- Related research: `thoughts/shared/research/[relevant].md`
- Similar implementation: `[file:line]`
```

### Step 5: Sync and Review

1. **Sync the thoughts directory**:
   - Run `humanlayer thoughts sync` to sync the newly created plan
   - This ensures the plan is properly indexed and available

2. **Present the draft plan location**:
   ```
   I've created the initial implementation plan at:
   `thoughts/shared/plans/[filename].md`

   Please review it and let me know:
   - Are the phases properly scoped?
   - Are the success criteria specific enough?
   - Any technical details that need adjustment?
   - Missing edge cases or considerations?
   ```

3. **Iterate based on feedback** - be ready to:
   - Add missing phases
   - Adjust technical approach
   - Clarify success criteria (both automated and manual)
   - Add/remove scope items
   - After making changes, run `humanlayer thoughts sync` again

4. **Continue refining** until the user is satisfied

## Important Guidelines

1. **Be Skeptical**:
   - Question vague requirements
   - Identify potential issues early
   - Ask "why" and "what about"
   - Don't assume - verify with code

2. **Be Interactive**:
   - Don't write the full plan in one shot
   - Get buy-in at each major step
   - Allow course corrections
   - Work collaboratively

3. **Be Thorough**:
   - Read all context files COMPLETELY before planning
   - Research actual code patterns using parallel sub-tasks
   - Include specific file paths and line numbers
   - Write measurable success criteria with clear automated vs manual distinction
   - automated steps should use `make` whenever possible - for example `make -C humanlayer-wui check` instead of `cd humanalyer-wui && bun run fmt`

4. **Be Practical**:
   - Focus on incremental, testable changes
   - Consider migration and rollback
   - Think about edge cases
   - Include "what we're NOT doing"

5. **Track Progress**:
   - Use TodoWrite to track planning tasks
   - Update todos as you complete research
   - Mark planning tasks complete when done

6. **No Open Questions in Final Plan**:
   - If you encounter open questions during planning, STOP
   - Research or ask for clarification immediately
   - Do NOT write the plan with unresolved questions
   - The implementation plan must be complete and actionable
   - Every decision must be made before finalizing the plan

## Success Criteria Guidelines

**Always separate success criteria into two categories:**

1. **Automated Verification** (can be run by execution agents):
   - Commands that can be run: `make test`, `npm run lint`, etc.
   - Specific files that should exist
   - Code compilation/type checking
   - Automated test suites

2. **Manual Verification** (requires human testing):
   - UI/UX functionality
   - Performance under real conditions
   - Edge cases that are hard to automate
   - User acceptance criteria

**Format example:**
```markdown
### Success Criteria:

#### Automated Verification:
- [ ] Database migration runs successfully: `make migrate`
- [ ] All unit tests pass: `go test ./...`
- [ ] No linting errors: `golangci-lint run`
- [ ] API endpoint returns 200: `curl localhost:8080/api/new-endpoint`

#### Manual Verification:
- [ ] New feature appears correctly in the UI
- [ ] Performance is acceptable with 1000+ items
- [ ] Error messages are user-friendly
- [ ] Feature works correctly on mobile devices
```

## Common Patterns

### For Database Changes:
- Start with schema/migration
- Add store methods
- Update business logic
- Expose via API
- Update clients

### For New Features:
- Research existing patterns first
- Start with data model
- Build backend logic
- Add API endpoints
- Implement UI last

### For Refactoring:
- Document current behavior
- Plan incremental changes
- Maintain backwards compatibility
- Include migration strategy

## Sub-task Spawning Best Practices

When spawning research sub-tasks:

1. **Spawn multiple tasks in parallel** for efficiency
2. **Each task should be focused** on a specific area
3. **Provide detailed instructions** including:
   - Exactly what to search for
   - Which directories to focus on
   - What information to extract
   - Expected output format
4. **Be EXTREMELY specific about directories**:
   - If the ticket mentions "WUI", specify `humanlayer-wui/` directory
   - If it mentions "daemon", specify `hld/` directory
   - Never use generic terms like "UI" when you mean "WUI"
   - Include the full path context in your prompts
5. **Specify read-only tools** to use
6. **Request specific file:line references** in responses
7. **Wait for all tasks to complete** before synthesizing
8. **Verify sub-task results**:
   - If a sub-task returns unexpected results, spawn follow-up tasks
   - Cross-check findings against the actual codebase
   - Don't accept results that seem incorrect

Example of spawning multiple tasks:
```python
# Spawn these tasks concurrently:
tasks = [
    Task("Research database schema", db_research_prompt),
    Task("Find API patterns", api_research_prompt),
    Task("Investigate UI components", ui_research_prompt),
    Task("Check test patterns", test_research_prompt)
]
```

## Example Interaction Flow

```
User: /implementation_plan
Assistant: I'll help you create a detailed implementation plan...

User: We need to add parent-child tracking for Claude sub-tasks. See thoughts/allison/tickets/eng_1478.md
Assistant: Let me read that ticket file completely first...

[Reads file fully]

Based on the ticket, I understand we need to track parent-child relationships for Claude sub-task events in the hld daemon. Before I start planning, I have some questions...

[Interactive process continues...]
```
````

### Confira você mesmo

- Existe um `SPEC.md` (ou uma issue de spec) antes de qualquer mudança no código.
- O agente fez as perguntas em rodadas numeradas, deu uma resposta recomendada pra cada uma e esperou as suas respostas e o seu sinal verde antes de escrever código.
- Cada ticket é uma fatia vertical fina que dá pra demonstrar sozinha, com os bloqueios listados.
- Você construiu a partir da spec em uma sessão nova.

### Erros comuns

- Construir na mesma sessão em que planejou. Comece uma sessão nova a partir do `SPEC.md`.
- Pôr caminho de arquivo e código dentro da spec. O to-spec do Matt Pocock: "NÃO inclua caminhos de arquivo específicos nem trechos de código. Eles podem ficar desatualizados muito rápido."
- Tickets horizontais (primeiro todo o backend, depois toda a interface). Corte tracer bullets: fatias finas que atravessam todas as camadas, cada uma pequena o bastante pra uma janela de contexto.
- Planejar um projeto enorme de uma vez só. Use o `/wayfinder` e resolva uma decisão por sessão.

### Fontes

- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [mattpocock/skills README](https://raw.githubusercontent.com/mattpocock/skills/main/README.md)
- [mattpocock/skills: grill-me SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/grill-me/SKILL.md)
- [mattpocock/skills: grilling SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/grilling/SKILL.md)
- [mattpocock/skills: to-spec SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-spec/SKILL.md)
- [mattpocock/skills: to-tickets SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-tickets/SKILL.md)
- [mattpocock/skills: wayfinder SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/wayfinder/SKILL.md)
- [Boris Cherny: thread of Jan 2, 2026](https://x.com/bcherny/status/2007179832300581177)
- [Addy Osmani: My LLM coding workflow going into 2026](https://addyosmani.com/blog/ai-coding-workflow/)
- [Harper Reed: My LLM codegen workflow atm](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/)
- [github/spec-kit](https://github.com/github/spec-kit)
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices)
- [Google codelab: Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity)
- [GitHub Docs: Copilot coding agent best practices](https://docs.github.com/copilot/tutorials/coding-agent/best-practices)
- [Anthropic: Permission modes](https://code.claude.com/docs/en/permission-modes)
- [github/spec-kit: Claude integration](https://github.com/github/spec-kit/blob/main/docs/integrations/claude.md)
- [Google codelab: Getting started with the Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide)
- [HumanLayer: Advanced context engineering for coding agents (Dex Horthy)](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)
- [HumanLayer create_plan.md (copy in the Zed repo)](https://raw.githubusercontent.com/zed-industries/zed/565782a1c769c90e58e012a80ea1c2d0cfcdb837/.claude/commands/create_plan.md)
- [Matt Pocock, /wayfinder: Nothing is too big to plan anymore, 2:10](https://www.youtube.com/watch?v=F3lL98Pj90o&t=130s)
- [Matt Pocock, A complete AI coding workflow, end-to-end, 8:31](https://www.youtube.com/watch?v=M6mYodf0dJM&t=511s)

---

