## S3. Give the agent the right context

Level: Context

**After this step you can** give your agent a short context file that says how to build, how to test and what "done" means.

### Why it matters

- Lauren Tan: "Agents generate their outputs based on their inputs... your codebase is one of the largest inputs." Workarounds and anti-patterns get "copied by the next agent since it looks like the established pattern" (talk, 3:01 and 4:33). Clean code is context too.
- [Anthropic](https://code.claude.com/docs/en/best-practices): "Only write down what Claude can't find by reading the repo, or what it would otherwise spend time rediscovering every session." Keep `CLAUDE.md` under 200 lines.
- [Matt Pocock](https://aihero.dev/a-complete-guide-to-agents-md) keeps the root file tiny and moves the rest into separate files, nested AGENTS.md files or skills, so the agent loads only what it needs right now. He calls this progressive disclosure.
- Karpathy, as quoted in the [andrej-karpathy-skills README](https://github.com/forrestchang/andrej-karpathy-skills): "The models make wrong assumptions on your behalf and just run along with them without checking." The four rules in that repo make the agent state its assumptions and ask.

### Do this now

**1.** Find where your tool reads project context.

*Claude Code.* `CLAUDE.md` at the repo root. Personal preferences go in `CLAUDE.local.md`, which you add to `.gitignore`. Rules for some paths only go in `.claude/rules/`.

*Codex.* `AGENTS.md`, in layers: your global defaults, the repo, and any folder with its own rules.

```text
~/.codex/AGENTS.md                         # Codex global personal defaults
<repo>/AGENTS.md                           # repo-level shared standards
<repo>/<subdir>/AGENTS.md                  # local rules for that folder
```

*Copilot.* A repo-wide file and path-specific files. Copilot's cloud agent also reads AGENTS.md, CLAUDE.md and GEMINI.md.

```text
<repo>/.github/copilot-instructions.md     # GitHub Copilot repo-wide instructions
<repo>/.github/instructions/*.instructions.md  # Copilot path-specific instructions
```

*Antigravity.* Rules for persistent guidance and Workflows for saved prompts. "Both Rules and Workflows can be applied globally or per workspace": global rules in `~/.gemini/GEMINI.md`, workspace rules in `.agents/rules/`, global workflows in `~/.gemini/config/global_workflows/`, workspace workflows in `.agents/workflows/` ([Antigravity IDE codelab](https://codelabs.developers.google.com/getting-started-agy-ide)).

*Cursor.* Cursor reads `AGENTS.md`, and project rules live in `.cursor/rules/`.

**2.** Write the file by hand and put your real commands first. Anthropic: "the single most useful line in your `CLAUDE.md` is the command that runs it", meaning the command that runs your checks. Copy the `CLAUDE.md` template from Ready files and swap in your commands.

**3.** Add the four Karpathy rules: Think Before Coding, Simplicity First, Surgical Changes, Goal-Driven Execution. They come from a community repo, not from Karpathy himself.

*Claude Code.* New project:

```bash
curl -o CLAUDE.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md
```

*Codex.* Use the same text as `AGENTS.md` (our suggestion; the repo README does not show this). (our command)

```bash
curl -o AGENTS.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md
```

*Antigravity.* Use the same text as `AGENTS.md` (our suggestion; the repo README does not show this). (our command)

```bash
curl -o AGENTS.md https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md
```

*Cursor.* The repo ships a Cursor project rule, `.cursor/rules/karpathy-guidelines.mdc`, with setup notes in its `CURSOR.md`.

**4.** Claude Code with an existing `CLAUDE.md`: append the rules instead.

```bash
echo "" >> CLAUDE.md
curl https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md >> CLAUDE.md
```

**5.** Or install the rules as a Claude Code plugin for all your projects. Type in the agent chat:

```text
/plugin marketplace add forrestchang/andrej-karpathy-skills
/plugin install andrej-karpathy-skills@karpathy-skills
```

**6.** Cut every line that fails Anthropic's test: "Could it find this by reading the code? Would it actually go and look? If both are yes, leave it out."

**7.** Build a feature map, so you and the agent use the same names for screens and features (Lauren Tan's idea). (our prompt)

```text
Build a feature map of this app: every screen and feature from the user's point of view, with the name we should both use for it, where it lives in the code, and how to open it when the app runs. Save it as docs/feature-map.md and add one line to AGENTS.md / CLAUDE.md telling agents to read it before UI work.
```

**8.** Scope rules to the folders they apply to. Copy `.claude/rules/api.md` from Ready files and edit the paths. *(Claude Code)*

**9.** Compact on purpose before the context fills up. HumanLayer keeps context use "in the 40%-60% range": write the progress to a markdown file, then start a fresh session from it. Dex Horthy's prompt:

```text
Write everything we did so far to progress.md, ensure to note the end goal, the approach we're taking, the steps we've done so far, and the current failure we're working on
```

**10.** Research the code before you plan, with subagents. Dex Horthy: "Subagents are about context control." Save HumanLayer's `research_codebase.md` from Ready files to `.claude/commands/`, run it, and give it your question. It writes a research doc on how the code works today. *(Claude Code)*

```text
/research_codebase
```

### Ready files

**`CLAUDE.md`**. Anthropic's example from Best practices for Claude Code. Replace the commands and conventions with yours.

```markdown
# Commands
- Install: pnpm install
- Run one test file: pnpm vitest run path/to/file.test.ts
- Typecheck: pnpm tsc --noEmit

# Conventions
- Use the error helpers in src/lib/errors.ts, never throw raw strings
- src/legacy/ is still live but don't copy its patterns into new code

# Gotchas
- Integration tests need DATABASE_URL set, see .env.example
```

**`.claude/rules/api.md`**. Anthropic's path-scoped rule. It applies only to files that match `paths`.

```markdown
---
paths:
  - "src/api/**/*.ts"
---
- Validate request bodies with the zod schemas in src/api/schemas/, don't hand-roll checks
- Every new endpoint needs an entry in openapi.yaml, CI fails without it
```

**`AGENTS.md`** (our template). Our skeleton, built only from the sections OpenAI's Codex docs say a good AGENTS.md covers, plus the `code_review.md` tip from the same page.

```markdown
# AGENTS.md
## Repo layout
## How to run
## Build / test / lint commands
## Conventions
## Constraints (do not ...)
## Definition of done
## Code review: see code_review.md
```

**`CLAUDE.md (Karpathy rules)`**. Verbatim from forrestchang/andrej-karpathy-skills (raw CLAUDE.md). The curl command above gives the same file.

````markdown
# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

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

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.
````

**`.claude/commands/research_codebase.md`**. HumanLayer's research command, verbatim from the copy pinned in the Zed repo (the upstream file moved). It saves to `thoughts/shared/research/` and calls HumanLayer's own sub-agents; change those paths and agent names to fit your repo.

````markdown
# Research Codebase

You are tasked with conducting comprehensive research across the codebase to answer user questions by spawning parallel sub-agents and synthesizing their findings.

## Initial Setup:

When this command is invoked, respond with:

```
I'm ready to research the codebase. Please provide your research question or area of interest, and I'll analyze it thoroughly by exploring relevant components and connections.
```

Then wait for the user's research query.

## Steps to follow after receiving the research query:

1. **Read any directly mentioned files first:**
   - If the user mentions specific files (tickets, docs, JSON), read them FULLY first
   - **IMPORTANT**: Use the Read tool WITHOUT limit/offset parameters to read entire files
   - **CRITICAL**: Read these files yourself in the main context before spawning any sub-tasks
   - This ensures you have full context before decomposing the research

2. **Analyze and decompose the research question:**
   - Break down the user's query into composable research areas
   - Take time to ultrathink about the underlying patterns, connections, and architectural implications the user might be seeking
   - Identify specific components, patterns, or concepts to investigate
   - Create a research plan using TodoWrite to track all subtasks
   - Consider which directories, files, or architectural patterns are relevant

3. **Spawn parallel sub-agent tasks for comprehensive research:**
   - Create multiple Task agents to research different aspects concurrently
   - We now have specialized agents that know how to do specific research tasks:

   **For codebase research:**
   - Use the **codebase-locator** agent to find WHERE files and components live
   - Use the **codebase-analyzer** agent to understand HOW specific code works
   - Use the **codebase-pattern-finder** agent if you need examples of similar implementations

   **For thoughts directory:**
   - Use the **thoughts-locator** agent to discover what documents exist about the topic
   - Use the **thoughts-analyzer** agent to extract key insights from specific documents (only the most relevant ones)

   **For web research (only if user explicitly asks):**
   - Use the **web-search-researcher** agent for external documentation and resources
   - IF you use web-research agents, instruct them to return LINKS with their findings, and please INCLUDE those links in your final report

   **For Linear tickets (if relevant):**
   - Use the **linear-ticket-reader** agent to get full details of a specific ticket
   - Use the **linear-searcher** agent to find related tickets or historical context

   The key is to use these agents intelligently:
   - Start with locator agents to find what exists
   - Then use analyzer agents on the most promising findings
   - Run multiple agents in parallel when they're searching for different things
   - Each agent knows its job - just tell it what you're looking for
   - Don't write detailed prompts about HOW to search - the agents already know

4. **Wait for all sub-agents to complete and synthesize findings:**
   - IMPORTANT: Wait for ALL sub-agent tasks to complete before proceeding
   - Compile all sub-agent results (both codebase and thoughts findings)
   - Prioritize live codebase findings as primary source of truth
   - Use thoughts/ findings as supplementary historical context
   - Connect findings across different components
   - Include specific file paths and line numbers for reference
   - Verify all thoughts/ paths are correct (e.g., thoughts/allison/ not thoughts/shared/ for personal files)
   - Highlight patterns, connections, and architectural decisions
   - Answer the user's specific questions with concrete evidence

5. **Gather metadata for the research document:**
   - Run the `hack/spec_metadata.sh` script to generate all relevant metadata
   - Filename: `thoughts/shared/research/YYYY-MM-DD_HH-MM-SS_topic.md`

6. **Generate research document:**
   - Use the metadata gathered in step 4
   - Structure the document with YAML frontmatter followed by content:

     ```markdown
     ---
     date: [Current date and time with timezone in ISO format]
     researcher: [Researcher name from thoughts status]
     git_commit: [Current commit hash]
     branch: [Current branch name]
     repository: [Repository name]
     topic: "[User's Question/Topic]"
     tags: [research, codebase, relevant-component-names]
     status: complete
     last_updated: [Current date in YYYY-MM-DD format]
     last_updated_by: [Researcher name]
     ---

     # Research: [User's Question/Topic]

     **Date**: [Current date and time with timezone from step 4]
     **Researcher**: [Researcher name from thoughts status]
     **Git Commit**: [Current commit hash from step 4]
     **Branch**: [Current branch name from step 4]
     **Repository**: [Repository name]

     ## Research Question

     [Original user query]

     ## Summary

     [High-level findings answering the user's question]

     ## Detailed Findings

     ### [Component/Area 1]

     - Finding with reference ([file.ext:line](link))
     - Connection to other components
     - Implementation details

     ### [Component/Area 2]

     ...

     ## Code References

     - `path/to/file.py:123` - Description of what's there
     - `another/file.ts:45-67` - Description of the code block

     ## Architecture Insights

     [Patterns, conventions, and design decisions discovered]

     ## Historical Context (from thoughts/)

     [Relevant insights from thoughts/ directory with references]

     - `thoughts/shared/something.md` - Historical decision about X
     - `thoughts/local/notes.md` - Past exploration of Y
       Note: Paths exclude "searchable/" even if found there

     ## Related Research

     [Links to other research documents in thoughts/shared/research/]

     ## Open Questions

     [Any areas that need further investigation]
     ```

7. **Add GitHub permalinks (if applicable):**
   - Check if on main branch or if commit is pushed: `git branch --show-current` and `git status`
   - If on main/master or pushed, generate GitHub permalinks:
     - Get repo info: `gh repo view --json owner,name`
     - Create permalinks: `https://github.com/{owner}/{repo}/blob/{commit}/{file}#L{line}`
   - Replace local file references with permalinks in the document

8. **Sync and present findings:**
   - Run `humanlayer thoughts sync` to sync the thoughts directory
   - Present a concise summary of findings to the user
   - Include key file references for easy navigation
   - Ask if they have follow-up questions or need clarification

9. **Handle follow-up questions:**
   - If the user has follow-up questions, append to the same research document
   - Update the frontmatter fields `last_updated` and `last_updated_by` to reflect the update
   - Add `last_updated_note: "Added follow-up research for [brief description]"` to frontmatter
   - Add a new section: `## Follow-up Research [timestamp]`
   - Spawn new sub-agents as needed for additional investigation
   - Continue updating the document and syncing

## Important notes:

- Always use parallel Task agents to maximize efficiency and minimize context usage
- Always run fresh codebase research - never rely solely on existing research documents
- The thoughts/ directory provides historical context to supplement live findings
- Focus on finding concrete file paths and line numbers for developer reference
- Research documents should be self-contained with all necessary context
- Each sub-agent prompt should be specific and focused on read-only operations
- Consider cross-component connections and architectural patterns
- Include temporal context (when the research was conducted)
- Link to GitHub when possible for permanent references
- Keep the main agent focused on synthesis, not deep file reading
- Encourage sub-agents to find examples and usage patterns, not just definitions
- Explore all of thoughts/ directory, not just research subdirectory
- **File reading**: Always read mentioned files FULLY (no limit/offset) before spawning sub-tasks
- **Critical ordering**: Follow the numbered steps exactly
  - ALWAYS read mentioned files first before spawning sub-tasks (step 1)
  - ALWAYS wait for all sub-agents to complete before synthesizing (step 4)
  - ALWAYS gather metadata before writing the document (step 5 before step 6)
  - NEVER write the research document with placeholder values
- **Path handling**: The thoughts/searchable/ directory contains hard links for searching
  - Always document paths by removing ONLY "searchable/" - preserve all other subdirectories
  - Examples of correct transformations:
    - `thoughts/searchable/allison/old_stuff/notes.md` → `thoughts/allison/old_stuff/notes.md`
    - `thoughts/searchable/shared/prs/123.md` → `thoughts/shared/prs/123.md`
    - `thoughts/searchable/global/shared/templates.md` → `thoughts/global/shared/templates.md`
  - NEVER change allison/ to shared/ or vice versa - preserve the exact directory structure
  - This ensures paths are correct for editing and navigation
- **Frontmatter consistency**:
  - Always include frontmatter at the beginning of research documents
  - Keep frontmatter fields consistent across all research documents
  - Update frontmatter when adding follow-up research
  - Use snake_case for multi-word field names (e.g., `last_updated`, `git_commit`)
  - Tags should be relevant to the research topic and components studied
````

### Check yourself

- Your `CLAUDE.md` or `AGENTS.md` is under 200 lines, and the commands that run your checks are near the top.
- A fresh session runs your tests with the command from the file, without searching for it.
- Every line passes the test: the agent could not find it by reading the code, or would not go and look.
- `docs/feature-map.md` exists, and your context file tells agents to read it before UI work.

### Common mistakes

- Shouting rules in capitals. Anthropic: "piling on emphasis mostly makes Claude over-apply the rule. If it's a rule that can't bend, turn it into a hook or a deny rule."
- Keeping a long generic file from `/init`. Matt Pocock says never run `/init` for CLAUDE.md; OpenAI's Codex docs say run it, then edit the result to match how your team builds, tests and ships. Either way the final file is short and real.
- Using the context file as a progress log. The Ralph Playbook (Clayton Farr's guide to Geoffrey Huntley's Ralph loop) keeps `AGENTS.md` to about 60 lines on how to build and run the project: "NOT a changelog or progress diary".
- Putting a style guide in the root file. It costs tokens on every turn; Matt Pocock moves it into a skill the agent loads only when it writes a component.

### Sources

- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills)
- [andrej-karpathy-skills CLAUDE.md (raw file)](https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md)
- [Andrej Karpathy: post of Jan 26, 2026](https://x.com/karpathy/status/2015883857489522876)
- [Matt Pocock: Never run claude /init](https://www.aihero.dev/never-run-claude-init)
- [Matt Pocock: A Complete Guide To AGENTS.md](https://aihero.dev/a-complete-guide-to-agents-md)
- [Matt Pocock: progressive disclosure (AI coding dictionary)](https://www.aihero.dev/ai-coding-dictionary/progressive-disclosure)
- [agentsmd/agents.md](https://github.com/agentsmd/agents.md)
- [AGENTS.md open format](https://agents.md/)
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices)
- [GitHub Docs: Copilot cloud agent, get the best results](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results)
- [GitHub Blog: 5 tips for writing better custom instructions for Copilot](https://github.blog/developer-skills/github/5-tips-for-writing-better-custom-instructions-for-copilot/)
- [Google codelab: Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity)
- [Clayton Farr: The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook)
- [Google codelab: Getting started with the Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide)
- [HumanLayer: Advanced context engineering for coding agents (Dex Horthy)](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md)
- [HumanLayer research_codebase.md (copy in the Zed repo)](https://raw.githubusercontent.com/zed-industries/zed/565782a1c769c90e58e012a80ea1c2d0cfcdb837/.claude/commands/research_codebase.md)
- [Lydia Hallie, Rethinking Claude Code Best Practices, 3:14](https://www.youtube.com/watch?v=vlfCjWuv4es&t=194s)
- [Matt Pocock, Watch me ship a 21,000-line feature, 10:23](https://www.youtube.com/watch?v=jVBlkOF8sHk&t=623s)

---

