## S7. Skills, slash commands, hooks, MCP

Level: Leverage

**After this step you can** install ready skills, add hooks and MCP servers, and turn repeat work into one command.

### Why it matters

- [Matt Pocock's skills](https://github.com/mattpocock/skills) cover the whole loop: interview, spec, tickets, TDD, implement, review, handoff. They are small and composable, work with any model, and you are encouraged to fork them.
- [Anthropic](https://code.claude.com/docs/en/best-practices): a rule that cannot bend belongs in a hook, not in prose. Keep the enforced set small: "If you ever find yourself at forty of them, most are probably preferences that Claude could have weighed on its own."
- Lauren Tan puts custom CLIs inside skills, so agents reuse the same CLI and driver every time, "which cuts down on token usage and is also testable" (talk, 10:37). Her skill stack, pstack, has an [unofficial port](https://github.com/michael-denyer/pstack-claude) for Claude Code, Codex and Copilot.
- [Context7](https://github.com/upstash/context7) gives the agent current docs for the libraries you use, so it stops guessing at old APIs.

### Do this now

**1.** Install Matt Pocock's skills. Use one method per agent; installing twice gives you duplicate skills.

*Claude Code.* Updates on its own:

```bash
claude plugin install mattpocock-skills@claude-plugins-official
```

*Codex.*

```bash
codex plugin marketplace add mattpocock/skills
codex plugin add mattpocock-skills@mattpocock
```

*Copilot.* Copilot also needs a one-time `extraKnownMarketplaces` entry in `~/.copilot/settings.json`.

```bash
copilot plugin marketplace add mattpocock/skills
copilot plugin install mattpocock-skills@mattpocock
```

*Gemini CLI.* Re-run to update:

```bash
gemini skills install https://github.com/mattpocock/skills.git --path skills/engineering
gemini skills install https://github.com/mattpocock/skills.git --path skills/productivity
```

*Cursor.* Include setup-matt-pocock-skills when prompted.

```bash
npx skills@latest add mattpocock/skills -a <agent>
```

*Antigravity.* Include setup-matt-pocock-skills when prompted.

```bash
npx skills@latest add mattpocock/skills -a <agent>
```

**2.** Then, once per repo, in the agent chat:

```text
/setup-matt-pocock-skills
```

**3.** Not sure which skill fits? Ask the router:

```text
/ask-matt
```

**4.** Add Superpowers: skills for brainstorming, plans, TDD, debugging and code review. They trigger automatically, so you don't need to do anything special.

*Claude Code.* In the agent chat:

```text
/plugin install superpowers@claude-plugins-official
```

*Codex.* Run `/plugins`, search `superpowers`, then Install Plugin.

*Cursor.* In Agent chat:

```text
/add-plugin superpowers
```

**5.** Add Lauren Tan's pstack (MIT).

*Claude Code.* Official, from Cursor's plugin repo. Then run `/setup-pstack` to pick models; in Claude Code the commands get a prefix, such as `/pstack:poteto-mode`. Inside a session:

```text
/plugin marketplace add cursor/plugins
/plugin install pstack@cursor-plugins
```

*Claude Code.* Unofficial port; start it with `/poteto-mode`, or ask for `poteto-mode` by name. Inside a session:

```text
/plugin marketplace add michael-denyer/pstack-claude
/plugin install pstack@pstack-claude
```

*Codex.* Unofficial port; start it with `/poteto-mode`, or ask for `poteto-mode` by name.

```bash
codex plugin marketplace add michael-denyer/pstack-claude
codex plugin add pstack@pstack-claude
```

*Copilot.* Unofficial port; start it with `/poteto-mode`, or ask for `poteto-mode` by name. Copilot CLI:

```bash
copilot plugin marketplace add michael-denyer/pstack-claude
copilot plugin install pstack@pstack-claude
```

*Any agent.* Unofficial port; start it with `/poteto-mode`, or ask for `poteto-mode` by name. Any harness:

```bash
npx open-pstack
```

**6.** Turn a rule that cannot bend into a hook. Ask the agent (Anthropic's example), then check it with `/hooks`: *(Claude Code)*

```text
write a hook that blocks edits to the migrations folder
```

**7.** Protect files the agent must never edit. Anthropic's PreToolUse hook (Ready files) exits with code 2 to block edits to `.env`, `package-lock.json` and `.git/`. Save the script, make it executable, and register it in `.claude/settings.json`. The agent can still change those files with shell commands, so also add a deny rule such as `Edit(/.env)` under `permissions.deny`. *(Claude Code)*

```bash
chmod +x .claude/hooks/protect-files.sh
```

**8.** Turn a task you repeat into your own skill. Save it as `.claude/skills/<name>/SKILL.md`, using the `release` skill in Ready files as the pattern. With `disable-model-invocation: true` it runs only when you type its name, such as `/release`.

**9.** Give the agent current library docs with Context7. Add `--claude` or `--cursor` to target one agent.

```bash
npx ctx7 setup
```

**10.** Then add "use context7" to a question, as in the README's example:

```text
How do I set up a Next.js 16 proxy? use context7
```

**11.** Connect an outside tool over MCP (Anthropic's example adds Notion), then check it with `/mcp`: *(Claude Code)*

```bash
claude mcp add --transport http notion https://mcp.notion.com/mcp
```

### Ready files

**`.claude/skills/release/SKILL.md`**. Anthropic's example skill. Because of `disable-model-invocation: true`, it runs only when you type `/release`.

```markdown
---
name: release
description: Cut a new release. Bumps the version, writes the changelog entry, tags it and pushes the tag so CI can publish.
disable-model-invocation: true
---
1. Make sure you're on main with a clean tree. If not, stop and ask.
2. Run `pnpm changeset version` and commit the result.
3. Summarize the PRs merged since the last tag into CHANGELOG.md, one line each, user-facing changes only.
4. Tag `v<new version>` and push the tag. CI publishes from there, never publish from your machine.
```

**`.claude/hooks/protect-files.sh`**. Anthropic's example from the hooks guide. Edit `PROTECTED_PATTERNS` to fit your repo. Needs `jq`.

```bash
#!/bin/bash
# protect-files.sh

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

# Normalize Windows backslash separators so the patterns below match
FILE_PATH="${FILE_PATH//\\//}"

PROTECTED_PATTERNS=(".env" "package-lock.json" ".git/")

for pattern in "${PROTECTED_PATTERNS[@]}"; do
  if [[ "$FILE_PATH" == *"$pattern"* ]]; then
    echo "Blocked: $FILE_PATH matches protected pattern '$pattern'" >&2
    exit 2
  fi
done

exit 0
```

**`.claude/settings.json (protect-files hook)`**. Registers the script before every Edit or Write. Test it: ask the agent to add a comment to `.env`; it should be blocked.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/protect-files.sh"
          }
        ]
      }
    ]
  }
}
```

### Check yourself

- Typing `/` in your agent lists the new skills, such as `/grill-with-docs` and `/to-spec`.
- `/hooks` lists your hook, and an edit to the migrations folder is blocked.
- Your own skill runs when you type its name.
- Your enforced rules fit on one screen.

### Common mistakes

- Installing the same pack twice, through two methods. You get every skill twice. The ECC README warns about this too: "Do not stack install methods."
- Installing huge catalogs at once. Take only the plugins you need.
- A user-invoked skill that calls another user-invoked skill. Matt Pocock's rule: user-invoked skills may call model-invoked skills, never other user-invoked ones.
- Writing a prose rule for something that must happen every time. That is a hook.

### Sources

- [Matt Pocock: mattpocock/skills](https://github.com/mattpocock/skills)
- [mattpocock/skills README](https://raw.githubusercontent.com/mattpocock/skills/main/README.md)
- [obra/superpowers](https://github.com/obra/superpowers)
- [michael-denyer/pstack-claude (unofficial port of pstack)](https://github.com/michael-denyer/pstack-claude)
- [cursor/plugins: pstack (Lauren Tan's upstream)](https://github.com/cursor/plugins/tree/main/pstack)
- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [upstash/context7](https://github.com/upstash/context7)
- [anthropics/skills](https://github.com/anthropics/skills)
- [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates)
- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)
- [wshobson/agents](https://github.com/wshobson/agents)
- [affaan-m/everything-claude-code (ECC)](https://github.com/affaan-m/everything-claude-code)
- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Google codelab: Authoring Google Antigravity Skills](https://codelabs.developers.google.com/getting-started-with-antigravity-skills)
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices)
- [Anthropic: Hooks guide](https://code.claude.com/docs/en/hooks-guide)
- [Barry Zhang and Mahesh Murag, Don't Build Agents, Build Skills Instead, 2:38](https://www.youtube.com/watch?v=CEvIs9y1uog&t=158s)
- [Boris Cherny, Building Claude Code, 35:54](https://www.youtube.com/watch?v=julbw1JuAz0&t=2154s)

---

## S8. Review, debug and stay safe

Level: Safety

**After this step you can** make sure nothing merges without an independent check, and roll back any change.

### Why it matters

- [Karpathy](https://x.com/karpathy/status/2015883857489522876): "They still sometimes change/remove comments and code they don't like or don't sufficiently understand as side effects, even if it is orthogonal to the task at hand." So read every diff.
- [pstack-claude](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md), the unofficial port of Lauren Tan's pstack, adds this rule: "Never count your own review, passing tests, or CI as the independent verdict."
- [Anthropic](https://code.claude.com/docs/en/best-practices): `/code-review` "reviews the diff in a fresh subagent that never saw your conversation".
- Lauren Tan's team moved review to evidence: "our code review process has now really shrunk into looking at verification artifacts instead. So things like videos, screenshots, diagrams, formal verification." (talk, 9:48)

### Do this now

**1.** Review every change in a fresh context, never in the session that wrote it.

*Claude Code.* In the agent chat:

```text
/code-review
```

*Codex.* Link a `code_review.md` from `AGENTS.md`, so reviews follow your standards.

*Antigravity.* Review the plan, the diffs and the walkthrough the agent produces, and leave comments to steer it. Check the project's security settings too.

*Copilot.* After you assign an issue, put new information in comments on Copilot's PR, not on the issue; it does not see issue comments made after assignment.

**2.** Review against the spec and skip style (Anthropic). Keep the "skip style" part: "A reviewer that's asked to find problems will always find *something*."

```text
use a subagent to review the rate limiter diff against SPEC.md, check every requirement is implemented and the listed edge cases have tests, report gaps that affect correctness and skip style
```

**3.** Add a second agent that reviews every PR in CI.

*Claude Code.* Copy the review workflow from Ready files to `.github/workflows/`. It runs when a PR opens or gets new commits and posts comments. It needs the `ANTHROPIC_API_KEY` secret (Step 10 sets it up).

*Codex.* Codex: `openai/codex-action@v1` runs `codex exec` in a locked-down job and posts the result as a PR comment. Copy the Codex workflow from Ready files; it needs the `OPENAI_API_KEY` secret.

**4.** Push back on the result. Two prompts from Boris Cherny's [team tips thread](https://x.com/bcherny/status/2017742741636321619):

```text
Grill me on these changes and don't make a PR until I pass your test.
Knowing everything you know now, scrap this and implement the elegant solution
```

**5.** Debugging: paste the raw error first, with nothing else, and add context only if that fails (Andrew Ng's lazy prompting). (our prompt)

```text
<paste the full raw error message / stack trace here, nothing else>
```

**6.** Or pipe a log straight in: *(Claude Code)*

```bash
cat error.log | claude -p "what's going on here"
```

**7.** Undo. `/rewind` (or `Esc` twice on an empty prompt) steps back in Claude Code. With any tool, your commits from Step 2 are the safety net.

```text
/rewind
```

**8.** Block dangerous commands with a pre-tool-use hook that blocks `rm -rf`. Ask for one the way you asked for the migrations hook in Step 7, or take a recipe from the Security section of [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code). There is no official ready-made `rm -rf` blocker: Anthropic ships a [Bash validator example](https://github.com/anthropics/claude-code/blob/main/examples/hooks/bash_command_validator_example.py) you can adapt, and says hook filters are best-effort, so "use the permission system rather than a hook to enforce a hard allow or deny."

**9.** Keep a human on irreversible actions. pstack's autonomy rule: reversible work goes ahead; force-push to shared branches, deploys, data deletion and customer messages pause for you.

**10.** Watch for cheating. [Kent Beck](https://tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes) steps in when the agent loops, adds features you did not ask for, or disables or deletes tests.

### Ready files

**`CLAUDE.md (Surgical Changes)`**. Section 3 of the Karpathy rules from Step 3. Add it alone if you skipped the full file.

```markdown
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
```

**`.github/workflows/claude-review.yml`**. The "Automatic PR Code Review" basic example from anthropics/claude-code-action (docs/solutions.md). It skips PRs from forks by default.

```yaml
name: Claude Auto Review
on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
      id-token: write
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 1

      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          prompt: |
            REPO: ${{ github.repository }}
            PR NUMBER: ${{ github.event.pull_request.number }}

            Please review this pull request with a focus on:
            - Code quality and best practices
            - Potential bugs or issues
            - Security implications
            - Performance considerations

            Note: The PR branch is already checked out in the current working directory.

            Use `gh pr comment` for top-level feedback.
            Use `mcp__github_inline_comment__create_inline_comment` (with `confirmed: true`) to highlight specific code issues.
            Only post GitHub comments - don't submit review text as messages.

          claude_args: |
            --allowedTools "mcp__github_inline_comment__create_inline_comment,Bash(gh pr comment:*),Bash(gh pr diff:*),Bash(gh pr view:*)"
```

**`.github/workflows/codex-review.yml`**. From the openai/codex-action README. The `:workspace` permission profile has no network access.

```yaml
name: Perform a code review when a pull request is created.
on:
  pull_request:
    types: [opened]

jobs:
  codex:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    outputs:
      final_message: ${{ steps.run_codex.outputs.final-message }}
    steps:
      - uses: actions/checkout@v5
        with:
          # Explicitly check out the PR's merge commit.
          ref: refs/pull/${{ github.event.pull_request.number }}/merge
          persist-credentials: false

      - name: Pre-fetch base and head refs for the PR
        env:
          PR_BASE_REF: ${{ github.event.pull_request.base.ref }}
          PR_NUMBER: ${{ github.event.pull_request.number }}
        run: |
          # Pass GitHub expressions through env and quote shell expansions.
          git fetch --no-tags origin \
            "$PR_BASE_REF" \
            "+refs/pull/$PR_NUMBER/head"

      # If you want Codex to build and run code, install any dependencies that
      # need to be downloaded before the "Run Codex" step. The recommended
      # :workspace permission profile does not grant network access.

      - name: Run Codex
        id: run_codex
        uses: openai/codex-action@v1
        with:
          openai-api-key: ${{ secrets.OPENAI_API_KEY }}
          permission-profile: ":workspace"
          prompt: |
            This is PR #${{ github.event.pull_request.number }} for ${{ github.repository }}.

            Review ONLY the changes introduced by the PR, so consider:
               git log --oneline ${{ github.event.pull_request.base.sha }}...${{ github.event.pull_request.head.sha }}

            Suggest any improvements, potential bugs, or issues.
            Be concise and specific in your feedback.

            Pull request title and body:
            ----
            ${{ github.event.pull_request.title }}
            ${{ github.event.pull_request.body }}

  post_feedback:
    runs-on: ubuntu-latest
    needs: codex
    if: needs.codex.outputs.final_message != ''
    permissions:
      issues: write
      pull-requests: write
    steps:
      - name: Report Codex feedback
        uses: actions/github-script@v7
        env:
          CODEX_FINAL_MESSAGE: ${{ needs.codex.outputs.final_message }}
        with:
          github-token: ${{ github.token }}
          script: |
            await github.rest.issues.createComment({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: context.payload.pull_request.number,
              body: process.env.CODEX_FINAL_MESSAGE,
            });
```

### Check yourself

- Every merged change was reviewed by a fresh context, not by the session that wrote it.
- Review reports list gaps against the spec, not style notes.
- You undid one change on purpose, with `/rewind` or git, and the project still builds.
- Every changed line traces to the request. Karpathy rules: "The test: Every changed line should trace directly to the user's request."

### Common mistakes

- Dropping "skip style" from a review prompt. You get nits instead of correctness gaps.
- Counting your own session's review or a green CI as the verdict.
- Letting an agent force-push, deploy, delete data or message customers without a pause.
- Skimming big diffs. Keep changes small (Step 5) so you can read every line.

### Sources

- [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills)
- [Andrej Karpathy: post of Jan 26, 2026](https://x.com/karpathy/status/2015883857489522876)
- [Lauren Tan's pstack: poteto-mode SKILL.md](https://raw.githubusercontent.com/michael-denyer/pstack-claude/HEAD/plugins/pstack/skills/poteto-mode/SKILL.md)
- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [Boris Cherny: team tips thread](https://x.com/bcherny/status/2017742741636321619)
- [0xquinto/bcherny-claude (community recreation of Boris Cherny's setup)](https://github.com/0xquinto/bcherny-claude)
- [Andrew Ng: The Benefits of Lazy Prompting](https://www.deeplearning.ai/the-batch/the-benefits-of-lazy-prompting)
- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)
- [Kent Beck: Augmented Coding: Beyond the Vibes](https://tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes)
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices)
- [Google codelab: Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity)
- [Microsoft Learn: assign, track and troubleshoot Copilot coding agent tasks](https://learn.microsoft.com/en-us/training/modules/github-copilot-code-agent/3-assign-track-troubleshoot-copilot-code-agent-tasks)
- [anthropics/claude-code-action: solutions (PR review)](https://github.com/anthropics/claude-code-action/blob/main/docs/solutions.md)
- [openai/codex-action](https://github.com/openai/codex-action)
- [Anthropic: Bash command validator example](https://github.com/anthropics/claude-code/blob/main/examples/hooks/bash_command_validator_example.py)
- [Lydia Hallie, Rethinking Claude Code Best Practices, 5:32](https://www.youtube.com/watch?v=vlfCjWuv4es&t=332s)
- [Boris Cherny, Building Claude Code, 45:14](https://www.youtube.com/watch?v=julbw1JuAz0&t=2714s)

---

