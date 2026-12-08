## S9. Parallel, AFK and cloud agents

Level: Scale

**After this step you can** run several agents at once, also while you sleep, without them stepping on each other.

### Why it matters

- [Anthropic](https://code.claude.com/docs/en/best-practices) lists five questions before you leave a task running on its own. Two of them: "Can it check its own work?" and "What's it allowed to touch? Permission rules, `dontAsk`, the sandbox, a worktree, the one branch it may push to."
- Lauren Tan: "I did something crazy last month and I shipped 3,000 pull requests to production." It took her months to get there, "a lot of them in my sleep". (talk, 0:42 and 1:42)
- [Geoffrey Huntley](https://ghuntley.com/ralph/)'s Ralph loop does one item per loop with fresh context, keeps state in files, and lets tests push back on bad work. When permissions are skipped, the sandbox is the real security boundary. [The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook) by Clayton Farr: "It's not if it gets popped, it's when. And what is the blast radius?"
- [Matt Pocock](https://cussid-huaz.github.io/agent-brain/concepts/ai/afk-implementation/) splits work into a day shift (you plan with the agent and write tickets) and a night shift (AFK agents implement them), per third-party notes on one of his videos.
- [Andrew Ng](https://charonhub.deeplearning.ai/the-ai-engineering-skills-map-in-detail-using-coding-agents/) is skeptical of very long autonomous runs: "the practical utility of very long-horizon tasks... has been amplified beyond reality."

### Do this now

**1.** Give each agent its own worktree, so parallel agents never share a checkout.

*Claude Code.* List gitignored files such as `.env` in `.worktreeinclude` (Ready files) to copy them into every new worktree.

```bash
claude -w feature-auth
```

*Any agent.* Plain git does the same:

```bash
git worktree add ../myapp-feature-x -b feature-x
```

**2.** Run a few sessions side by side. [Boris Cherny](https://x.com/bcherny/status/2007179832300581177) runs 5 in his terminal, numbers the tabs 1-5, and uses system notifications to know when one needs input. Claude Code shows background sessions on one screen (research preview):

```bash
claude agents
```

**3.** Split a big change across many agents. It splits the work into 5 to 30 units; each unit gets its own worktree and opens a PR. *(Claude Code)*

```text
/batch migrate every handler to the v2 response helpers
```

**4.** Several agents in one checkout? Add Peter Steinberger's rule to `AGENTS.md`, so one agent does not undo another's work:

```text
Unknown changes = other agent. Continue, touching own scope. Conflict/problem: stop + ask.
```

**5.** Run a whole spec with parallel subagents on one integration branch (Matt Pocock's skills):

```text
/implement-spec <spec ref>
```

**6.** Run headless with caps on turns and spend. Replace N with your limits. *(Claude Code)*

```bash
claude -p "..." --max-turns N --max-budget-usd N
```

**7.** The Ralph loop: the same prompt again and again, one task per pass, with state kept in files. Run it only inside a sandbox or container.

```bash
while :; do cat PROMPT.md | claude ; done
```

**8.** The full `loop.sh` and `PROMPT_build.md` from the Ralph Playbook (Clayton Farr) are in Ready files. Plan mode writes `IMPLEMENTATION_PLAN.md`; build mode picks one task per pass. Sandbox or container only: the script skips every permission check.

```bash
./loop.sh              # Build mode, unlimited iterations
./loop.sh 20           # Build mode, max 20 iterations
./loop.sh plan         # Plan mode, unlimited iterations
./loop.sh plan 5       # Plan mode, max 5 iterations
```

**9.** Clean up worktrees left behind by `claude -p --worktree` runs. If git refuses because a worktree is locked, unlock it first:

```bash
git worktree unlock <path>
git worktree remove <path>
```

**10.** Copilot: assign a well-scoped issue to Copilot like any user (it reacts with eyes), and it works on it in the cloud. Use the issue skeleton from Step 4.

### Ready files

**`.worktreeinclude`**. Anthropic: put this at the repo root to list gitignored files that get copied into every new worktree.

```text
.env
```

**`loop.sh (Ralph Playbook)`**. Verbatim from the Ralph Playbook (Clayton Farr). It runs `claude -p --dangerously-skip-permissions` and pushes after every pass: never run it on your main machine, only in a sandbox or container.

```bash
#!/bin/bash
# Usage: ./loop.sh [plan] [max_iterations]
# Examples:
#   ./loop.sh              # Build mode, unlimited iterations
#   ./loop.sh 20           # Build mode, max 20 iterations
#   ./loop.sh plan         # Plan mode, unlimited iterations
#   ./loop.sh plan 5       # Plan mode, max 5 iterations

# Parse arguments
if [ "$1" = "plan" ]; then
    # Plan mode
    MODE="plan"
    PROMPT_FILE="PROMPT_plan.md"
    MAX_ITERATIONS=${2:-0}
elif [[ "$1" =~ ^[0-9]+$ ]]; then
    # Build mode with max iterations
    MODE="build"
    PROMPT_FILE="PROMPT_build.md"
    MAX_ITERATIONS=$1
else
    # Build mode, unlimited (no arguments or invalid input)
    MODE="build"
    PROMPT_FILE="PROMPT_build.md"
    MAX_ITERATIONS=0
fi

ITERATION=0
CURRENT_BRANCH=$(git branch --show-current)

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Mode:   $MODE"
echo "Prompt: $PROMPT_FILE"
echo "Branch: $CURRENT_BRANCH"
[ $MAX_ITERATIONS -gt 0 ] && echo "Max:    $MAX_ITERATIONS iterations"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Verify prompt file exists
if [ ! -f "$PROMPT_FILE" ]; then
    echo "Error: $PROMPT_FILE not found"
    exit 1
fi

while true; do
    if [ $MAX_ITERATIONS -gt 0 ] && [ $ITERATION -ge $MAX_ITERATIONS ]; then
        echo "Reached max iterations: $MAX_ITERATIONS"
        break
    fi

    # Run Ralph iteration with selected prompt
    # -p: Headless mode (non-interactive, reads from stdin)
    # --dangerously-skip-permissions: Auto-approve all tool calls (YOLO mode)
    # --output-format=stream-json: Structured output for logging/monitoring
    # --model opus: Primary agent uses Opus for complex reasoning (task selection, prioritization)
    #               Can use 'sonnet' in build mode for speed if plan is clear and tasks well-defined
    # --verbose: Detailed execution logging
    cat "$PROMPT_FILE" | claude -p \
        --dangerously-skip-permissions \
        --output-format=stream-json \
        --model opus \
        --verbose

    # Push changes after each iteration
    git push origin "$CURRENT_BRANCH" || {
        echo "Failed to push. Creating remote branch..."
        git push -u origin "$CURRENT_BRANCH"
    }

    ITERATION=$((ITERATION + 1))
    echo -e "\n\n======================== LOOP $ITERATION ========================\n"
done
```

**`PROMPT_build.md (Ralph Playbook)`**. The Playbook's build-mode prompt. Subagent names assume Claude. It commits and runs `git push` after each task.

```text
0a. Study `specs/*` with up to 500 parallel Sonnet subagents to learn the application specifications.
0b. Study @IMPLEMENTATION_PLAN.md.
0c. For reference, the application source code is in `src/*`.

1. Your task is to implement functionality per the specifications using parallel subagents. Follow @IMPLEMENTATION_PLAN.md and choose the most important item to address. Before making changes, search the codebase (don't assume not implemented) using Sonnet subagents. You may use up to 500 parallel Sonnet subagents for searches/reads and only 1 Sonnet subagent for build/tests. Use Opus subagents when complex reasoning is needed (debugging, architectural decisions).
2. After implementing functionality or resolving problems, run the tests for that unit of code that was improved. If functionality is missing then it's your job to add it as per the application specifications. Ultrathink.
3. When you discover issues, immediately update @IMPLEMENTATION_PLAN.md with your findings using a subagent. When resolved, update and remove the item.
4. When the tests pass, update @IMPLEMENTATION_PLAN.md, then `git add -A` then `git commit` with a message describing the changes. After the commit, `git push`.

99999. Important: When authoring documentation, capture the why — tests and implementation importance.
999999. Important: Single sources of truth, no migrations/adapters. If tests unrelated to your work fail, resolve them as part of the increment.
9999999. As soon as there are no build or test errors create a git tag. If there are no git tags start at 0.0.0 and increment patch by 1 for example 0.0.1  if 0.0.0 does not exist.
99999999. You may add extra logging if required to debug issues.
999999999. Keep @IMPLEMENTATION_PLAN.md current with learnings using a subagent — future work depends on this to avoid duplicating efforts. Update especially after finishing your turn.
9999999999. When you learn something new about how to run the application, update @AGENTS.md using a subagent but keep it brief. For example if you run commands multiple times before learning the correct command then that file should be updated.
99999999999. For any bugs you notice, resolve them or document them in @IMPLEMENTATION_PLAN.md using a subagent even if it is unrelated to the current piece of work.
999999999999. Implement functionality completely. Placeholders and stubs waste efforts and time redoing the same work.
9999999999999. When @IMPLEMENTATION_PLAN.md becomes large periodically clean out the items that are completed from the file using a subagent.
99999999999999. If you find inconsistencies in the specs/* then use an Opus 4.5 subagent with 'ultrathink' requested to update the specs.
999999999999999. IMPORTANT: Keep @AGENTS.md operational only — status updates and progress notes belong in `IMPLEMENTATION_PLAN.md`. A bloated AGENTS.md pollutes every future loop's context.
```

### Check yourself

- Two agents worked at the same time in separate worktrees, and neither touched the other's files.
- Your unattended run stopped on its own at the turn or budget cap.
- Each AFK result came back as a commit or PR with test output you can read.
- Any loop that skips permissions runs only inside a sandbox or container.

### Common mistakes

- Going AFK before Step 6. AFK works only with strong feedback loops, deep modules and tightly scoped tickets (notes on Matt Pocock's approach).
- Running `--dangerously-skip-permissions` on your own machine.
- Keeping state in the chat. Keep it in files and git, so the next run can pick it up.
- Two agents in one checkout. One worktree per agent.

### Sources

- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [Clayton Farr: The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook)
- [Geoffrey Huntley: Ralph](https://ghuntley.com/ralph/)
- [Talk: Ralph loops, AI Engineer Europe 2026](https://ai.engineer/talks/2TLXsxkz0zI-ralph-loops-build-dumb-ai-loops-that)
- [Ralph loop plugin page (commands not checked)](https://claude.com/plugins/ralph-loop)
- [Third-party notes on Matt Pocock's day shift and night shift](https://cussid-huaz.github.io/agent-brain/concepts/ai/afk-implementation/)
- [Matt Pocock: AFK (AI coding dictionary)](https://www.aihero.dev/ai-coding-dictionary/afk)
- [Boris Cherny: thread of Jan 2, 2026](https://x.com/bcherny/status/2007179832300581177)
- [Andrew Ng: Using coding agents (letter)](https://charonhub.deeplearning.ai/the-ai-engineering-skills-map-in-detail-using-coding-agents/)
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [Claude Help Center: advanced Claude Code usage tips](https://support.claude.com/en/articles/14554000-advanced-claude-code-usage-tips)
- [Microsoft Learn: assign, track and troubleshoot Copilot coding agent tasks](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks)
- [GitHub Docs: Copilot coding agent best practices](https://docs.github.com/copilot/tutorials/coding-agent/best-practices)
- [steipete/agent-scripts: AGENTS.MD](https://github.com/steipete/agent-scripts/blob/main/AGENTS.MD)
- [Boris Cherny, Building Claude Code, 33:41](https://www.youtube.com/watch?v=julbw1JuAz0&t=2021s)
- [Matt Pocock, I Open-Sourced My Own AFK Software Factory, 0:40](https://www.youtube.com/watch?v=E5-QK3CDVQM&t=40s)

---

## S10. Your software factory

Level: Factory

**After this step you can** feed tasks in and get verified PRs out, while the codebase gets better on its own.

### Why it matters

- Lauren Tan: "before you jump into building out a software factory... whenever you correct your agent, try and do it by improving your codebase first. Start with a lint rule to prevent new occurrences of anti-patterns and then clean up those old patterns" (talk, 15:11).
- What her team gets: "last month, our team shipped a ridiculous 11,000 pull requests to production", with reverted PRs "steady at about half a percent" (13:39, 14:21).
- [Matt Pocock](https://raw.githubusercontent.com/mattpocock/skills/main/README.md) keeps the codebase improving: `/retro` after a session and `/improve-codebase-architecture` every few days.
- [Warp Learn](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory), a free factory course, adds scoring (agents grade tasks against rubrics you define) and self-improvement (an agent finds tasks that score poorly and suggests changes to the code or agent skills).

### Do this now

**1.** Check the foundations first. Every past correction is a lint rule, type or test (Step 6). The agent proves its work with evidence (Step 6). An independent review runs on every change (Step 8). If any of these is missing, go back before you automate.

**2.** Run the factory loop: a ticket labelled `ready-for-agent` (from `/to-spec`), an agent implements it in a worktree, tests and `/verify` evidence, an independent review, low-risk changes auto-merge, and `/retro` suggests improvements to checks, standards and steering files. Matt Pocock's skills give you the commands:

```text
/ask-matt                          # not sure which skill? ask the router
/grill-with-docs                   # before EVERY change
/to-spec                           # conversation -> spec issue (ready-for-agent)
/to-tickets                        # spec -> tracer-bullet tickets with blockers
/implement <ticket ref>            # tdd + typecheck + tests + commit + code-review
/implement-spec <spec ref>         # whole spec, integration branch, parallel subagents
/improve-codebase-architecture     # every few days
/retro                             # end of session: suggests fixes to checks, standards, tooling
/wayfinder                         # big fuzzy project -> decision map
/handoff                           # before /clear or a new session
```

**3.** Put the agent in CI. Run `/install-github-app` in Claude Code inside your repo. It installs the Claude GitHub App, writes the `@claude` workflow and the PR review workflow, and saves the secret. You must be a repository admin and signed in to the GitHub CLI (`gh auth login`). Then comment `@claude` on an issue or PR. Manual setup: install the app, add the secret and copy `claude.yml` from Ready files.

```text
/install-github-app
```

**4.** Run agents on your issues inside a sandbox with Matt Pocock's Sandcastle (`@ai-hero/sandcastle`, MIT). The default sandbox is Bubblewrap on Linux and WSL2 and Seatbelt on macOS. Its `parallel-planner-with-review` template runs a planner (Opus, one pass) that picks unblocked issues, one implementer per issue (Sonnet, up to 100 passes) in its own sandbox, a reviewer when the branch has new commits, and a merger.

```bash
npm install --save-dev @ai-hero/sandcastle
npx @ai-hero/sandcastle init
cp .sandcastle/.env.example .sandcastle/.env
npx tsx .sandcastle/main.mts
```

**5.** Deploy on merge. Vercel CLI, from its README:

```bash
npm i -g vercel
vercel init     # Pick an example project
cd <PROJECT>    # Change directory to the new project
vercel          # Deploy to the cloud
```

**6.** Make evidence the review. Every PR carries the command output and a screenshot or short video (the evidence prompt from Step 6). Lauren Tan's team reviews "videos, screenshots, diagrams, formal verification" instead of reading every line.

**7.** Cap work in progress when reviews back up. Dex Horthy (Why Software Factories Fail, 17:16): fix the issue description or the program design before you send another wave of agents.

**8.** Keep a task list the agents cannot game. In Anthropic's harness for long-running agents, every feature starts as `"passes": false`, and agents may edit the file "only by changing the status of a passes field". Use the shape in Ready files.

**9.** Add formal verification for your riskiest property. pstack's skill checks invariants that tests cannot reach and leaves a project skill that future agents can rerun:

```text
/create-formal-verification-skill
```

**10.** Add release fuzzing once the basics hold. On every new release, GrokBot automatically spins up a new Cursor project that uses the app like a real user, opens a fix PR for each bug it finds, and auto-merges it (Lauren Tan, 16:21).

**11.** Want a full method with roles and a chief-of-staff agent? BMAD-METHOD v7. It is heavy for a first factory.

```bash
# Interactive installer: pick modules and coding tools once
npx bmad-method

# Or headless for scripts and CI
npx bmad-method install -m method -t claude-code -y
```

### Ready files

**`feature_list.json (one entry)`**. Example entry from Anthropic's Effective harnesses for long-running agents.

```json
{"category": "functional", "description": "New chat button creates a fresh conversation", "steps": ["Navigate to main interface", "Click the 'New Chat' button", "Verify a new conversation is created", "Check that chat area shows welcome state", "Verify conversation appears in sidebar"], "passes": false}
```

**`.github/workflows/claude.yml`**. From anthropics/claude-code-action (examples/claude.yml): the agent answers `@claude` in issues and PRs. Needs the `ANTHROPIC_API_KEY` or `CLAUDE_CODE_OAUTH_TOKEN` secret.

```yaml
name: Claude Code

on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]
  issues:
    types: [opened, assigned]
  pull_request_review:
    types: [submitted]

jobs:
  claude:
    if: |
      (github.event_name == 'issue_comment' && contains(github.event.comment.body, '@claude')) ||
      (github.event_name == 'pull_request_review_comment' && contains(github.event.comment.body, '@claude')) ||
      (github.event_name == 'pull_request_review' && contains(github.event.review.body, '@claude')) ||
      (github.event_name == 'issues' && (contains(github.event.issue.body, '@claude') || contains(github.event.issue.title, '@claude')))
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
      issues: write
      id-token: write
      actions: read # Required for Claude to read CI results on PRs
    steps:
      - name: Checkout repository
        uses: actions/checkout@v6
        with:
          fetch-depth: 1

      - name: Run Claude Code
        id: claude
        uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}

          # Optional: Customize the trigger phrase (default: @claude)
          # trigger_phrase: "/claude"

          # Optional: Trigger when specific user is assigned to an issue
          # assignee_trigger: "claude-bot"

          # Optional: Configure Claude's behavior with CLI arguments
          # claude_args: |
          #   --model claude-opus-4-1-20250805
          #   --max-turns 10
          #   --allowedTools "Bash(npm install),Bash(npm run build),Bash(npm run test:*),Bash(npm run lint:*)"
          #   --system-prompt "Follow our coding standards. Ensure all new code has tests. Use TypeScript for new files."

          # Optional: Advanced settings configuration
          # settings: |
          #   {
          #     "env": {
          #       "NODE_ENV": "test"
          #     }
          #   }
```

**`.sandcastle/main.mts`**. Sandcastle's blank template (Linux, Bubblewrap; macOS imports Seatbelt instead). The task goes in `.sandcastle/prompt.md`.

```ts
import { run, claudeCode } from "@ai-hero/sandcastle";
import { bwrap } from "@ai-hero/sandcastle/sandboxes/bwrap";

// Blank template: customize this to build your own orchestration.
// Run this with: npx tsx .sandcastle/main.mts
// Or add to package.json scripts: "sandcastle": "npx tsx .sandcastle/main.mts"

await run({
  agent: claudeCode("opus"),
  sandbox: bwrap(),
  promptFile: "./.sandcastle/prompt.md",
});
```

### Check yourself

- A ticket labelled `ready-for-agent` became a merged PR with test output and a screenshot or video attached, and you approved it from the artifacts.
- You track reverts. Lauren Tan's team holds them "steady at about half a percent".
- `/retro` suggested at least one new or better check, doc or skill, and you applied it.
- Force-push to shared branches, deploys, data deletion and customer messages still pause for a human.

### Common mistakes

- Automating before the foundations. A loop that produces slop, once automated, produces more slop.
- Auto-merging risky changes. Keep auto-merge for low-risk changes.
- Starting at "Code must not be reviewed by humans." That is the far end of the ladder, not a first factory.
- Never feeding lessons back. No `/retro` and no new checks means the codebase stops getting better.

### Sources

- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [mattpocock/skills README](https://raw.githubusercontent.com/mattpocock/skills/main/README.md)
- [mattpocock/skills: to-spec SKILL.md](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-spec/SKILL.md)
- [michael-denyer/pstack-claude (unofficial port of pstack)](https://github.com/michael-denyer/pstack-claude)
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [Warp Learn: Build a Self-Improving Software Factory](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory)
- [Warp blog: the Warp Learn software factory course](https://www.warp.dev/blog/warp-learn-software-factory-course)
- [Warp: the self-improvement loop](https://www.warp.dev/articles/self-improvement-loop-software-factory)
- [Warp docs: self-improvement](https://docs.warp.dev/factories/measure-and-improve/self-improvement/)
- [StrongDM: Software Factory](https://factory.strongdm.ai/)
- [Simon Willison on the StrongDM software factory](https://simonwillison.net/2026/Feb/7/software-factory/)
- [Stanford Law: Built by agents, tested by agents, trusted by whom?](https://law.stanford.edu/2026/02/08/built-by-agents-tested-by-agents-trusted-by-whom/)
- [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD)
- [anthropics/claude-code-action](https://github.com/anthropics/claude-code-action)
- [Anthropic: Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions)
- [Matt Pocock: Sandcastle](https://github.com/mattpocock/sandcastle)
- [Vercel CLI README](https://github.com/vercel/vercel/tree/main/packages/cli)
- [Dex Horthy, Why Software Factories Fail, 17:16](https://www.youtube.com/watch?v=Ib5GBkD555M&t=1036s)
- [Matt Pocock, I Open-Sourced My Own AFK Software Factory, 6:53](https://www.youtube.com/watch?v=E5-QK3CDVQM&t=413s)

---

## Sources

### People

- [Andrej Karpathy: post of Jan 26, 2026](https://x.com/karpathy/status/2015883857489522876): Andrej Karpathy: the 20% to 80% shift; the failure modes quoted in the karpathy-skills README.
- [Andrej Karpathy: "agentic engineering" post of Feb 4, 2026](https://x.com/karpathy/status/2019137879310836075): Andrej Karpathy: picks "agentic engineering" as his favorite name.
- [The New Stack: Karpathy names "agentic engineering"](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/): Andrej Karpathy: from "vibe coding" (Feb 2025) to "agentic engineering" (Feb 2026).
- [Latent Space: notes on Karpathy's Software 3.0 talk](https://www.latent.space/p/s3): Andrej Karpathy: Software 3.0 talk, YC AI Startup School, June 2025 (partial autonomy, autonomy slider).
- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g): Lauren Tan (GrokBot team): trust first, then automation. Quotes in this course use her timecodes.
- [Lauren Tan, talk at a GrokBot event (video)](https://www.youtube.com/watch?v=Cmoh-yR-usA): Lauren Tan: a longer recording (about 60 min). The timecodes in this course follow the 17-minute AI Engineer talk above.
- [Lauren Tan transcript, Part 1 (secondary)](https://sozai.app/transcript/spacex-ai-engineer-lauren-tan-part-1/): Secondary coverage of Lauren Tan's talk.
- [Lauren Tan talk, video summary (secondary)](https://youtubesummary.com/summary/Cmoh-yR-usA): Secondary coverage of Lauren Tan's talk.
- [Matt Pocock: mattpocock/skills](https://github.com/mattpocock/skills): Matt Pocock: skills for the whole loop, from grilling to retro.
- [Matt Pocock: A Complete Guide To AGENTS.md](https://aihero.dev/a-complete-guide-to-agents-md): Matt Pocock: keep the root context file tiny.
- [Boris Cherny: thread of Jan 2, 2026](https://x.com/bcherny/status/2007179832300581177): Boris Cherny, creator of Claude Code: plan mode, parallel sessions, pre-allowed commands.
- [Simon Willison: Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/): Simon Willison: tests as the multiplier; what stays the human's job.
- [Simon Willison: Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/): Simon Willison: Agentic Engineering Patterns guide.
- [Kent Beck: Augmented Coding: Beyond the Vibes](https://tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes): Kent Beck: augmented coding, TDD and Tidy First with agents.
- [Geoffrey Huntley: Ralph](https://ghuntley.com/ralph/): Geoffrey Huntley: the Ralph loop.
- [Harper Reed: My LLM codegen workflow atm](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/): Harper Reed: idea, spec, plan, then execution, with spec.md, prompt_plan.md and todo.md.
- [Addy Osmani: My LLM coding workflow going into 2026](https://addyosmani.com/blog/ai-coding-workflow/): Addy Osmani: spec first, small iterative chunks.
- [Simon Willison on Dan Shapiro's five levels](https://simonwillison.net/2026/Jan/28/the-five-levels/): Dan Shapiro: the five levels, from spicy autocomplete to the dark factory.
- [StrongDM: Software Factory](https://factory.strongdm.ai/): StrongDM: the software factory manifesto.
- [Andrew Ng: The AI Engineering Skills Map](https://www.deeplearning.ai/the-batch/the-ai-engineering-skills-map): Andrew Ng: using coding agents as one of four core AI engineering skills for 2026.
- [Andrew Ng: The Benefits of Lazy Prompting](https://www.deeplearning.ai/the-batch/the-benefits-of-lazy-prompting): Andrew Ng: send a quick prompt or the raw error first.
- [HumanLayer: Advanced context engineering for coding agents (Dex Horthy)](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md): Dex Horthy: frequent intentional compaction, research, plan, implement.
- [steipete/agent-scripts: AGENTS.MD](https://github.com/steipete/agent-scripts/blob/main/AGENTS.MD): Peter Steinberger: his shared agent rules.

### Free courses and guides

- [Anthropic Academy: Claude Code in Action](https://anthropic.skilljar.com/claude-code-in-action): Anthropic Academy, free with email signup: CLAUDE.md, skills, permission modes, hooks, verification, headless runs.
- [DeepLearning.AI: Vibe Coding 101 with Replit](https://www.deeplearning.ai/short-courses/vibe-coding-101-with-replit/): Beginner short course: principles of agentic code development.
- [DeepLearning.AI: Build Apps with Windsurf's AI Coding Agents](https://www.deeplearning.ai/short-courses/build-apps-with-windsurfs-ai-coding-agents): Beginner short course: building apps with an IDE coding agent.
- [Google codelab: Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity): Install and configure Antigravity; rules, workflows and artifacts.
- [Google codelab: Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide): A newer IDE-focused Antigravity intro.
- [Google codelab: Authoring Google Antigravity Skills](https://codelabs.developers.google.com/getting-started-with-antigravity-skills): Writing skills for Antigravity's agent.
- [Warp Learn: Build a Self-Improving Software Factory](https://www.warp.dev/learn/build-a-self-improving-software-factory/what-is-a-software-factory): A free software factory course: agents, automations, runners, skills, scorers.
- [freeCodeCamp: Claude Code Handbook](https://www.freecodecamp.org/news/claude-code-handbook/): A long beginner handbook on Claude Code.
- [Microsoft Learn: assign, track and troubleshoot Copilot coding agent tasks](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks): How to assign, track and troubleshoot Copilot coding agent tasks.
- [Matt Pocock: progressive disclosure (AI coding dictionary)](https://www.aihero.dev/ai-coding-dictionary/progressive-disclosure): Matt Pocock's AI coding dictionary: progressive disclosure.
- [Matt Pocock: AFK (AI coding dictionary)](https://www.aihero.dev/ai-coding-dictionary/afk): Matt Pocock's AI coding dictionary: AFK.
- [Talk: Ralph loops, AI Engineer Europe 2026](https://ai.engineer/talks/2TLXsxkz0zI-ralph-loops-build-dumb-ai-loops-that): Talk on Ralph loops.

### Official docs and posts

- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices): The most quoted page in this course.
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents): Initializer and coding agents, feature lists, one feature at a time.
- [Claude Code docs index](https://code.claude.com/docs/llms.txt): Index of all Claude Code docs pages.
- [Claude Help Center: advanced Claude Code usage tips](https://support.claude.com/en/articles/14554000-advanced-claude-code-usage-tips): Worktrees for parallel agents and other tips.
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices): Plan mode, AGENTS.md, /init, PLANS.md, skills, code_review.md.
- [AGENTS.md open format](https://agents.md/): The open AGENTS.md format.
- [GitHub Docs: Copilot cloud agent, get the best results](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results): Copilot instruction files and how its cloud agent reads them.
- [GitHub Docs: Copilot coding agent best practices](https://docs.github.com/copilot/tutorials/coding-agent/best-practices): Well-scoped issues with acceptance criteria.
- [GitHub Blog: 5 tips for writing better custom instructions for Copilot](https://github.blog/developer-skills/github/5-tips-for-writing-better-custom-instructions-for-copilot/): Short, self-contained instructions.
- [Warp: the self-improvement loop](https://www.warp.dev/articles/self-improvement-loop-software-factory): Scorers and observer agents.
- [Simon Willison on the StrongDM software factory](https://simonwillison.net/2026/Feb/7/software-factory/): Commentary on the StrongDM manifesto.
- [Stanford Law: Built by agents, tested by agents, trusted by whom?](https://law.stanford.edu/2026/02/08/built-by-agents-tested-by-agents-trusted-by-whom/): Commentary on agent-built, agent-tested code.
- [Anthropic: Hooks guide](https://code.claude.com/docs/en/hooks-guide): Protect-files, format-on-edit and Stop hook examples.

### Repos

- [anthropics/claude-code (install)](https://github.com/anthropics/claude-code): Claude Code itself.
- [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills): Four rules as CLAUDE.md or a plugin. A community distillation, not an official release.
- [Matt Pocock: mattpocock/skills](https://github.com/mattpocock/skills): grill-me, to-spec, to-tickets, tdd, implement, code-review, handoff, wayfinder.
- [michael-denyer/pstack-claude (unofficial port of pstack)](https://github.com/michael-denyer/pstack-claude): Unofficial port of Lauren Tan's pstack for Claude Code, Codex, Copilot and more.
- [obra/superpowers](https://github.com/obra/superpowers): Skills that trigger on their own: brainstorming, plans, TDD, debugging, review.
- [github/spec-kit](https://github.com/github/spec-kit): Spec-driven development: constitution, specify, plan, tasks, implement.
- [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp): Lets the agent drive a real browser.
- [upstash/context7](https://github.com/upstash/context7): Current library docs for the agent.
- [anthropics/skills](https://github.com/anthropics/skills): Anthropic's official skills.
- [agentsmd/agents.md](https://github.com/agentsmd/agents.md): The AGENTS.md format.
- [ryoppippi/ccusage](https://github.com/ryoppippi/ccusage): Token and cost reports for Claude Code, Codex and others.
- [0xquinto/bcherny-claude (community recreation of Boris Cherny's setup)](https://github.com/0xquinto/bcherny-claude): Community recreation of Boris Cherny's setup.
- [Clayton Farr: The Ralph Playbook](https://github.com/ClaytonFarr/ralph-playbook): Geoffrey Huntley's Ralph playbook.
- [Kent Beck: CLAUDE.md in KentBeck/BPlusTree3](https://raw.githubusercontent.com/KentBeck/BPlusTree3/main/rust/docs/CLAUDE.md): Kent Beck's TDD CLAUDE.md.
- [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates): A catalog CLI of skills, agents, commands, MCPs, hooks.
- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code): A curated index; see Start Here and Security.
- [wshobson/agents](https://github.com/wshobson/agents): Many small plugins; install only what you need.
- [affaan-m/everything-claude-code (ECC)](https://github.com/affaan-m/everything-claude-code): A large harness of agents, skills, hooks and commands. Heavy for beginners.
- [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD): A full agile method with roles. Heavy for beginners.
- [Ralph loop plugin page (commands not checked)](https://claude.com/plugins/ralph-loop): Official Ralph loop plugin page; commands not checked.
- [cursor/plugins: pstack (Lauren Tan's upstream)](https://github.com/cursor/plugins/tree/main/pstack): Lauren Tan's pstack, official install.
- [Matt Pocock: Sandcastle](https://github.com/mattpocock/sandcastle): Agents in a sandbox: planner, implementers, reviewer, merger.
- [anthropics/claude-code-action](https://github.com/anthropics/claude-code-action): Claude Code in GitHub Actions: @claude workflow and PR review.
- [openai/codex-action](https://github.com/openai/codex-action): Codex in GitHub Actions: PR review bot.

