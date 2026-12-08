## S5. Build in small steps

Level: Prompting

**After this step you can** make each session do one small, checkable thing and hand off cleanly to the next.

### Why it matters

- [Anthropic](https://code.claude.com/docs/en/best-practices): specific prompts beat vague ones. Name where to look, what test to write and which pattern to follow.
- Karpathy's advice, as the [andrej-karpathy-skills README](https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/README.md) reports it: give the agent success criteria instead of steps, and let it loop until they pass.
- Lauren Tan's first rule in [pstack](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md): "First message → restate the user's goal and the smallest change that meets it, then proceed."
- [Matt Pocock](https://github.com/mattpocock/skills) passes context between sessions with `/handoff`, so each fresh session starts with what it needs and nothing more.

### Do this now

**1.** Write specific prompts. Anthropic's "instead of / try" pairs:

```text
# Instead of "fix the login bug":
users report login fails after the session times out. look at token refresh in src/auth/, write a failing test that reproduces it, then fix it

# Instead of "add a calendar widget":
follow the pattern in HotDogWidget.php and build a calendar widget that lets you pick a month and page between years. no new libraries
```

**2.** When you want the whole feature, not just the layout, say so (Anthropic):

```text
build the settings page from the mockup. be ambitious: empty and error states, the save flow wired up, keyboard navigation, not just the layout
```

**3.** Give success criteria, not steps. Fill in this template: (our prompt)

```text
Goal: <one sentence>.
Success criteria (all must pass):
1. <test command> exits 0 2. <specific behavior you can check> 3. No changes outside <files/dirs>.
First write a failing test that captures criterion 2. Then loop: implement, run tests, fix, until all criteria pass. State your assumptions before starting; if anything is ambiguous, ask me first.
```

**4.** For code you care about, one small chunk at a time: (our prompt)

```text
Context: <paste/attach the relevant files, docs, error output>.
Next change (one small, concrete step only): <describe>.
Before writing code: give me 2-3 approaches with pros/cons and your recommendation. Wait for my pick.
After implementing: show the diff, run the tests, and suggest the next smallest step.
```

**5.** Steer early. Anthropic: "Watch the first minute, press `Esc` the moment Claude drifts, and after two failed corrections run `/clear` and write a better prompt instead of a third." *(Claude Code)*

```text
/clear
```

**6.** Add Lauren Tan's first rule to your context file:

```text
First message → restate the user's goal and the smallest change that meets it, then proceed.
```

**7.** Keep each spec to one topic. The Ralph Playbook's test, "One Sentence Without 'And'": "If you need 'and' to describe what it does, it's probably multiple topics." Good: "The color extraction system analyzes images to identify dominant colors". Too big: "The user system handles authentication, profiles, and billing" (3 topics).

**8.** Run an approved plan one phase at a time with HumanLayer's implement command (Ready files). It ticks off each step in the plan file, runs the checks, and when the code does not match the plan it will "Present the mismatch clearly and ask for guidance". *(Claude Code)*

```text
/implement_plan thoughts/shared/plans/<plan>.md
```

**9.** Before you clear or end a session, write a handoff with Matt Pocock's skill. It saves the doc in your OS temp folder, not the repo; ask it for the path if it doesn't show one. (our prompt)

```text
/handoff next: implement ticket "<title>" from the spec
```

**10.** In the new session, point the agent at the handoff: (our prompt)

```text
Read <path to the handoff doc> and continue.
```

### Ready files

**`CLAUDE.md (Goal-Driven Execution)`**. Section 4 of the Karpathy rules from Step 3. Add it alone if you skipped the full file.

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

**`.claude/commands/implement_plan.md`**. HumanLayer's implement command, verbatim from the copy pinned in the Zed repo. Pairs with `create_plan.md` from Step 4.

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

### Check yourself

- Each session ends with one change: a diff you read, a test that passed and a commit.
- The agent restated the goal and the smallest change before it started.
- You never made a third correction in one session; you cleared and rewrote the prompt instead.
- A fresh session picked up from the handoff without you explaining again.

### Common mistakes

- Telling the agent to "keep going" or not to be lazy. Anthropic says this no longer helps; give it a check to pass instead.
- Asking it to think harder. Anthropic: effort is the control, and those phrases are "ordinary prompt text that nudges Claude within its effort setting rather than keywords that raise it".
- Vague asks like "fix the login bug". Say where to look, what test to write and what done means.
- One huge session for a whole feature. Split it into tickets (Step 4) and run one per session.

### Sources

- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [andrej-karpathy-skills README](https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/README.md)
- [Lauren Tan's pstack: poteto-mode SKILL.md](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md)
- [mattpocock/skills README](https://raw.githubusercontent.com/mattpocock/skills/main/README.md)
- [mattpocock/skills: handoff SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/handoff/SKILL.md)
- [mattpocock/skills: to-tickets SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-tickets/SKILL.md)
- [Harper Reed: My LLM codegen workflow atm](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/)
- [Simon Willison on Harper Reed's workflow](https://simonwillison.net/2025/Feb/21/my-llm-codegen-workflow-atm/)
- [HumanLayer implement_plan.md (copy in the Zed repo)](https://raw.githubusercontent.com/zed-industries/zed/565782a1c769c90e58e012a80ea1c2d0cfcdb837/.claude/commands/implement_plan.md)
- [Clayton Farr: The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook)
- [Matt Pocock, /handoff is my new favourite skill, 4:49](https://www.youtube.com/watch?v=dtAJ2dOd3ko&t=289s)
- [Matt Pocock, Full Walkthrough: Workflow for AI Coding, 41:57](https://www.youtube.com/watch?v=-QFHIoCo-Ko&t=2517s)

---

## S6. Feedback loops: make the agent prove it works

Level: Verification

**After this step you can** make the agent check its own work and show you the evidence.

### Why it matters

- Lauren Tan: "whenever you're correcting your agent, think about how you can make that a deterministic check instead of adding another line to your rules or your AGENTS.md" (talk, 3:08). She adds: "most of my token usage goes to verification." (12:13)
- [Anthropic](https://code.claude.com/docs/en/best-practices): "Give Claude something it can run that comes back pass or fail. Once it has that, it can keep going on its own and you don't have to watch."
- [Simon Willison](https://simonwillison.net/2025/Oct/7/vibe-engineering/): "if your project has a robust, comprehensive and stable test suite agentic coding tools can fly with it".
- [Kent Beck](https://raw.githubusercontent.com/KentBeck/BPlusTree3/main/rust/docs/CLAUDE.md) keeps the agent to one test at a time: "Always write one test at a time, make it run, then improve structure."
- Andrew Ng describes three loops: the agentic coding loop (every few minutes), the developer feedback loop (tens of minutes to hours) and the external feedback loop (hours to weeks). This step builds the first one.

### Do this now

**1.** Turn your last corrections into checks (built on Lauren Tan's rule): (our prompt)

```text
Look at the last 5 times I corrected you in this project (check git history and this conversation).
For each correction, propose a deterministic check that makes the mistake impossible next time: a lint rule, a type, a test, or a directory/import boundary. Prefer checks with error messages that tell the agent how to fix the root cause. Implement the top 3, run them on the whole codebase, and list every existing violation as a cleanup task.
```

**2.** Find the patterns agents keep copying: (our prompt)

```text
Find patterns in this codebase that agents keep copying but we don't want (workarounds, deprecated APIs, timers used as quick fixes, comments that justify hacks).
For each: show 3 examples, propose a lint rule or an API change that bans it, and estimate how many files need cleanup.
```

**3.** Apply Lauren Tan's bans where they fit. Ban what needs nuance: "anything that requires nuance to use well often leads to slop"; her team banned React `useEffect` in product code. Ban almost all comments: "we decided to just ban 99% of comments". Make lint errors tell the agent to fix the root cause.

**4.** Give the agent a check and let it loop (Anthropic):

```text
run the auth tests after, and keep going until they pass
```

**5.** In Claude Code, `/goal` keeps a run going until the condition holds, and `/verify` has Claude build and run the app and look at the result.

```text
/goal all tests in tests/auth pass and lint is clean
/verify
```

**6.** Block the finish until the checks pass: add the Stop hook from Ready files to `.claude/settings.json`. *(Claude Code)*

**7.** Format every file the agent edits with a PostToolUse hook (Anthropic's example, needs `jq` and Prettier). Merge it from Ready files into `.claude/settings.json` next to the Stop hook. *(Claude Code)*

**8.** Let the agent run the app in a real browser with Playwright MCP. Other clients: use the `mcpServers` config from Ready files.

*Claude Code.*

```bash
claude mcp add playwright npx @playwright/mcp@latest
```

*Codex.*

```bash
codex mcp add playwright npx "@playwright/mcp@latest"
```

**9.** Then ask it to use the app like a user would: (our prompt)

```text
Open http://localhost:3000 with Playwright, click through the signup flow, and tell me what breaks.
```

**10.** Make evidence part of "done": (our prompt)

```text
Before you tell me a UI change is done: run the app, open the changed screen, take a screenshot (or a short video), and attach it with a one-line note on what you checked.
If you cannot run it, say so instead of claiming it works.
```

**11.** Work test first with Kent Beck's `CLAUDE.md` from Ready files. Keep `plan.md` as a list of tests, then type:

```text
go
```

**12.** Simon Willison's session openers, from his Agentic Engineering Patterns guide. The first shows the agent that tests exist and how to run them; the second makes it write a failing test before the code.

```text
First run the tests
Use red/green TDD
```

**13.** Make "done" mean proven. Save Lauren Tan's `principle-prove-it-works` from Ready files as `.claude/skills/principle-prove-it-works/SKILL.md` and run it before you accept a result: "Proxies (file mtimes, self-reports, cached output, "it compiles") do not count."

**14.** Two rules from the Superpowers skills (Step 7), word for word. Put them in your context file:

```text
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST
```

### Ready files

**`.claude/settings.json (Stop hook)`**. Anthropic's example: Claude cannot finish until the typecheck passes. Exit code 2 blocks the stop and stderr goes back to Claude. It blocks at most 8 stops in a row; raise the cap with `CLAUDE_CODE_STOP_HOOK_BLOCK_CAP`.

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

**`CLAUDE.md (Kent Beck, TDD)`**. Kent Beck's file from KentBeck/BPlusTree3. Keep `plan.md` as a list of tests and type `go`.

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

**`mcp.json (Playwright)`**. The `mcpServers` config from microsoft/playwright-mcp, for clients that read this format.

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

**`.claude/skills/principle-prove-it-works/SKILL.md`**. From Lauren Tan's pstack (cursor/plugins). `disable-model-invocation: true` means it runs only when you call it.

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

**`.claude/settings.json (format on edit)`**. Anthropic's PostToolUse example from the hooks guide: after every Edit or Write, Prettier formats that file.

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

### Check yourself

- The agent's "done" message includes the command it ran and its output, or a screenshot. Anthropic: "'All tests pass' on its own tells you very little."
- You broke a type on purpose, and the Stop hook kept the agent working until it was fixed.
- At least three past corrections are now lint rules, types, tests or import boundaries, with a cleanup list for old violations.
- The agent opened the app in a real browser and reported what it saw.

### Common mistakes

- Adding another line to `CLAUDE.md` after each correction instead of a check.
- Lint errors that only say what is wrong. Lauren Tan's team writes rules that "give good and very helpful error messages telling the agent to fix the root cause... rather than just patch around it".
- Tests that mock internals or recompute the code's own logic. Matt Pocock's tdd skill: "Tests verify behavior through public interfaces, not implementation details."
- Doing the checking yourself. pstack: "Never hand the human a check you could run."

### Sources

- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Lauren Tan's pstack: poteto-mode SKILL.md](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md)
- [michael-denyer/pstack-claude (unofficial port of pstack)](https://github.com/michael-denyer/pstack-claude)
- [Simon Willison: Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/)
- [Simon Willison: Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/)
- [Kent Beck: CLAUDE.md in KentBeck/BPlusTree3](https://raw.githubusercontent.com/KentBeck/BPlusTree3/main/rust/docs/CLAUDE.md)
- [Kent Beck: Augmented Coding: Beyond the Vibes](https://tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes)
- [mattpocock/skills: tdd SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/tdd/SKILL.md)
- [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)
- [Andrew Ng: three feedback loops (The Batch, June 26, 2026 issue)](https://www.deeplearning.ai/the-batch/three-key-loops-for-building-great-software)
- [cursor/plugins: pstack principle-prove-it-works](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-prove-it-works/SKILL.md)
- [obra/superpowers: test-driven-development](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md)
- [obra/superpowers: systematic-debugging](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md)
- [Anthropic: Hooks guide](https://code.claude.com/docs/en/hooks-guide)
- [Lauren Tan, All Code Is Slop (Except Mine), 11:51](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=711s)
- [Matt Pocock, Full Walkthrough: Workflow for AI Coding, 55:44](https://www.youtube.com/watch?v=-QFHIoCo-Ko&t=3344s)

---

