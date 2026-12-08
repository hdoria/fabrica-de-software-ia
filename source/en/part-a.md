# AI software factory, from zero

A free course in 10 steps: from your first coding agent to a small software factory where agents pick tasks, write code, test it, review it and merge it with guardrails.

It is for total beginners who have never used a coding agent, and for developers who already code with AI and want to reach the factory level.

New to coding agents? Start at Step 1 and go in order. Already using Claude Code, Codex, Antigravity, Cursor or Copilot? Jump to Step 6.

Every step has the same parts: the goal, why it matters, actions with exact prompts and commands, ready files, a self check, common mistakes and sources.

Read it here, or drop this file into your repo and ask your agent to walk you through it one step at a time. Prompts marked "our prompt" are ours; everything else is quoted from the linked source.

---

## S1. The ladder: from vibe coding to a software factory

Level: Mindset

**After this step you can** name your level on the ladder and say what you still do yourself.

### Why it matters

- Andrej Karpathy coined "vibe coding" in Feb 2025: "There's a new kind of coding I call 'vibe coding', where you fully give in to the vibes, embrace exponentials, and forget that the code even exists." His words: "It's not too bad for throwaway weekend projects, but still quite amusing." ([post](https://x.com/karpathy/status/1886192184808149383))
- A year later, on Feb 4, 2026, he [picked "agentic engineering"](https://x.com/karpathy/status/2019137879310836075) as his favorite name for the professional version: agents write the code, and you direct and verify it. In his [Jan 26, 2026 post](https://x.com/karpathy/status/2015883857489522876) he described moving from about 20% agent coding in November 2025 to about 80% in December 2025.
- Lauren Tan (GrokBot team) on the software factory: "I think of it as all about trust. Not blind trust, but investing in your agents' environment so you can trust that your agents are going to do the right thing." (talk "All Code Is Slop (Except Mine)", 1:23)
- [Anthropic's best practices](https://code.claude.com/docs/en/best-practices) draw the line this course follows. For your prompt, `CLAUDE.md` or a skill, "there's no *guarantee*". For "a hook, a deny rule, or a managed setting. Claude Code applies this every time."

### Do this now

**1.** Find your rung. **Vibe coding**: you stop reading the code; Karpathy keeps it for throwaway projects. **AI coding**: the agent writes parts and you review everything, like the "coding intern" level in Dan Shapiro's five levels. **Agentic engineering**: agents write most of the code; you plan, direct and verify. **Software factory**: tasks go in, merged PRs come out, and your job is the checks around the line.

**2.** Decide what stays your job. [Simon Willison](https://simonwillison.net/2025/Oct/7/vibe-engineering/) lists it: "researching approaches, deciding on high-level architecture, writing specifications, defining success criteria, designing agentic loops, planning QA". Write down which of these you do today.

**3.** Learn the order of trust. Lauren Tan invests in four layers, in this order: (1) the code itself: good API design, architecture, refactoring; (2) deterministic checks: lint rules, type systems, compilers, tests, which "constrain what agents can do and force them to do the right thing by default"; (3) verification, runtime and formal; (4) a little prose last: rules, skills, AGENTS.md, "things that require judgment."

**4.** Look at the destination. On every new release, GrokBot automatically spins up a new Cursor project that "will fuzz the entire application, the entire build, and it will find bugs by running the app and using it like a real user", then opens fix PRs for each bug it finds and auto-merges them (Lauren Tan, 16:21). At the far end, the [StrongDM manifesto](https://factory.strongdm.ai/) says: "Code must not be written by humans." and "Code must not be reviewed by humans." Dan Shapiro calls that last level the dark factory.

**5.** Set your autonomy per task. In his Software 3.0 talk (June 2025), Karpathy describes partial autonomy with an autonomy slider: more freedom where a task is simple and low risk, less where it is complex or risky. Build an Iron Man suit that makes you stronger, not a robot that replaces you, and keep the AI on a leash ([talk notes](https://www.latent.space/p/s3)).

### Ready files

No file in this step. Your first file comes in Step 3.

### Check yourself

- You can name your rung in one sentence.
- You can list Lauren Tan's four layers of trust in order.
- For one rule you care about, you can say whether it is prose (prompt, CLAUDE.md, skill) or a check (hook, deny rule, lint rule, test).

### Common mistakes

- Vibe coding on code you care about. Karpathy meant it for throwaway weekend projects.
- Building the factory first. Lauren Tan: "if your inner coding loop produces slop, then automating that loop just produces more slop and you need to throw more and more and more tokens at the problem."
- Starting at the far end. Simon Willison called StrongDM's "Code must not be reviewed by humans" "the most interesting" of its rules, and asked how it could be sensible "when we all know how prone LLMs are to making inhuman mistakes". Treat it as a destination, not a first step.
- Adding more prose when a check would do. Prose gives no guarantee; hooks and tests run every time.

### Sources

- [Andrej Karpathy: "vibe coding" post of Feb 2, 2025](https://x.com/karpathy/status/1886192184808149383)
- [Andrej Karpathy: "agentic engineering" post of Feb 4, 2026](https://x.com/karpathy/status/2019137879310836075)
- [The New Stack: Karpathy names "agentic engineering"](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/)
- [Andrej Karpathy: post of Jan 26, 2026](https://x.com/karpathy/status/2015883857489522876)
- [Latent Space: notes on Karpathy's Software 3.0 talk](https://www.latent.space/p/s3)
- [Analytics India Magazine: report on Karpathy's talk](https://analyticsindiamag.com/global-tech/2025-is-not-the-year-of-ai-agents/)
- [Lauren Tan: "All Code Is Slop (Except Mine)", AI Engineer talk (YouTube, 17 min)](https://www.youtube.com/watch?v=O_zcc6Xl12g)
- [Simon Willison: Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/)
- [Simon Willison on Dan Shapiro's five levels](https://simonwillison.net/2026/Jan/28/the-five-levels/)
- [Dan Shapiro: The Five Levels (repost)](https://werd.io/the-five-levels-from-spicy-autocomplete-to-the-software-factory/)
- [StrongDM: Software Factory](https://factory.strongdm.ai/)
- [Simon Willison on the StrongDM software factory](https://simonwillison.net/2026/Feb/7/software-factory/)
- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [Andrej Karpathy, Software Is Changing (Again), 18:22](https://www.youtube.com/watch?v=LCEmiRjPEtQ&t=1102s)
- [Lauren Tan, All Code Is Slop (Except Mine), 2:03](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=123s)

---

## S2. Set up your agent

Level: Tools

**After this step you can** run a coding agent in your project, with git as your safety net.

### Why it matters

- An agent edits files and runs commands in your project. Pick one tool (Claude Code, Codex, Antigravity, Cursor or the Copilot agent) and finish the course with it; commands are given per tool where they differ.
- [Anthropic](https://code.claude.com/docs/en/best-practices): new terminal and VS Code sessions start in auto mode. While you learn, `claude --permission-mode manual` lets you see each edit first, and `Shift+Tab` cycles permission modes.
- [Boris Cherny](https://github.com/0xquinto/bcherny-claude), who created Claude Code, pre-allows safe commands with `/permissions` instead of skipping permissions, so common commands such as npm, git and gh do not prompt. His words: "I don't use --dangerously-skip-permissions. Instead, I use /permissions to pre-allow common bash commands that I know are safe in my environment" ([post](https://x.com/bcherny/status/2007179854077407667)).
- Commit before your first prompt and after every change you accept, so any step can be undone (our rule). Track spend from day one with [ccusage](https://github.com/ryoppippi/ccusage), which reads Claude Code and Codex usage.

### Do this now

**1.** Install the agent you picked.

*Claude Code.* macOS, Linux or WSL:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

*Claude Code.* macOS with Homebrew:

```bash
brew install --cask claude-code
```

*Claude Code.* Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

*Claude Code.* Windows with winget:

```powershell
winget install Anthropic.ClaudeCode
```

*Codex.* One of the install options in the [Codex README](https://github.com/openai/codex):

```bash
npm i -g @openai/codex
```

*Antigravity.* Follow Google's free codelab, [Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity).

**2.** Put your project under git before the first prompt. (our command)

```bash
git init && git add -A && git commit -m "before AI"
```

**3.** Start the agent inside your project folder.

*Claude Code.* Start in manual mode so you approve each edit. Later, `Shift+Tab` cycles permission modes.

```bash
claude --permission-mode manual
```

*Codex.* "Then simply run `codex` to get started."

```bash
codex
```

**4.** Pre-allow the safe commands you run all the time instead of skipping permissions. Type these in the Claude Code chat:

```text
/permissions
/fewer-permission-prompts
```

**5.** Write your allow and deny rules into a settings file, so they hold in every session. Anthropic's example (Ready files) lets lint and tests run without asking and stops the agent reading `.env` files. Settings files are strict JSON: a `//` comment or a trailing comma is a syntax error. *(Claude Code)*

**6.** After each change you accept, review the hunks and commit them. (our command)

```bash
git add -p && git commit -m "<what this step did>"
```

**7.** Check what you spend.

*Claude Code.* Usage by day, week, month, session or 5-hour billing window:

```bash
npx ccusage@latest              # All detected sources by day (default)
npx ccusage@latest daily        # All detected sources by day
npx ccusage@latest weekly       # All detected sources by week
npx ccusage@latest monthly      # All detected sources by month
npx ccusage@latest session      # All detected sources by session
npx ccusage@latest blocks       # Claude Code 5-hour billing windows
```

*Codex.* Usage by day:

```bash
npx ccusage@latest codex daily
```

### Ready files

**`~/.claude/settings.json (allow and deny)`**. Anthropic's example from the Claude Code settings docs. Put it in `.claude/settings.json` to share it with your team through the repo.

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

### Check yourself

- Your git history has a "before AI" commit, then one commit per accepted change.
- In manual mode, the agent asked before its first edit.
- A command you pre-allowed ran without a prompt; everything else still asks.
- `npx ccusage@latest` prints your usage by day.

### Common mistakes

- Skipping all permissions on day one. Pre-allow safe commands with `/permissions` instead.
- Starting without git. Without a commit you cannot undo what the agent did.
- Installing Claude Code with npm. Its README says: "Installation via npm is deprecated."
- Trying three tools at once. Pick one and finish the course with it.

### Sources

- [anthropics/claude-code (install)](https://github.com/anthropics/claude-code)
- [Anthropic: Best practices for Claude Code](https://code.claude.com/docs/en/best-practices)
- [0xquinto/bcherny-claude (community recreation of Boris Cherny's setup)](https://github.com/0xquinto/bcherny-claude)
- [Boris Cherny: thread of Jan 2, 2026](https://x.com/bcherny/status/2007179832300581177)
- [ryoppippi/ccusage](https://github.com/ryoppippi/ccusage)
- [Google codelab: Getting Started with Google Antigravity](https://codelabs.developers.google.com/getting-started-google-antigravity)
- [Google codelab: Getting Started with Antigravity IDE](https://codelabs.developers.google.com/getting-started-agy-ide)
- [OpenAI: Codex best practices](https://developers.openai.com/codex/learn/best-practices)
- [Boris Cherny: post on /permissions](https://x.com/bcherny/status/2007179854077407667)
- [openai/codex (install)](https://github.com/openai/codex)
- [Anthropic: Claude Code settings](https://code.claude.com/docs/en/settings)
- [Tech With Tim, Claude Code Full Tutorial for Beginners, 1:10](https://www.youtube.com/watch?v=ntDIxaeo3Wg&t=70s)
- [Tech With Tim, Claude Code Full Tutorial for Beginners, 10:13](https://www.youtube.com/watch?v=ntDIxaeo3Wg&t=613s)

---

