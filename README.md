# Open-source link in bio page: your photo, a short bio and all your links on one page

The page you put in your Instagram, TikTok or YouTube bio — on your own domain, with no monthly fee and no
branding of someone else's service. Run it in one command; change it in plain words with your AI agent.

**Run it:**

```bash
npm install && npm run dev
```

Open http://localhost:3000. No account, no keys, no database.

**Put it online:**

```bash
npx -y apiway deploy --publish
```

Publish anywhere. Easiest: the command above — hosting and an address in a minute, free to start; your own domain
in one more step. No account yet: `npx -y apiway deploy --anonymous`.

## What is inside

- Your photo, name, handle and a short bio.
- Your links as big buttons that are easy to tap; one can stand out as the main one.
- Round icons for Instagram, TikTok, YouTube, X, Telegram, WhatsApp, email and a website.
- Your colours. A good preview when the link is shared. Fast on a phone: one small page, no trackers.

## Make it yours

Everything is in `links.config.ts`. Tell your agent: «my name is …, my links are …, make it dark green» —
it edits that file and publishes again.

## Your agent and Apiway

The folder carries the Apiway MCP config for Claude Code, Cursor, VS Code / Copilot, Codex, Gemini CLI, Qwen Code,
Roo Code, Kilo Code, Kiro, Zed, Continue, OpenCode and Crush — open it and allow `apiway`. Any other agent: see
`AGENTS.md` → «Connect Apiway to your agent».

## Hosting on Apiway

Hosting, a Postgres database, an address and your own domain in one command, free to start:
https://apiway.ai/go/template/link-in-bio

## Self-hosting

- Set `DATABASE_URL` to your Postgres (required in production); migrations run by themselves on start.
- The server listens on `PORT` (3000). `Dockerfile` and `docker-compose.yml` included.
- AI, email and SMS features run through Apiway; without it they stay quietly off and the rest works the same.

License: MIT.
