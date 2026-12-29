# Church Website Blueprint

An adaptive, source-faithful framework for using your preferred AI agent to discover, plan, write, design, and improve a church website.

> **Experimental status:** Version `0.1.0` is an early field-testing release. The architecture and templates are usable, but the complete workflow has not yet been validated across many church projects. Expect refinements as real projects reveal gaps.

The framework is designed to be used by people and an AI agent together:

- **People** supply church knowledge, source materials, decisions, correction, and approval through a simple guided process.
- **The agent** reads the portable skill, maintains project state, prepares interviews, structures evidence, identifies gaps, and creates the next artifact.

Bring the agentic system you already use. The repository is not tied to one model or product; it can work with Codex, Claude Code, OpenCode, OpenClaw, Hermes, or another agent that can read files, follow instructions, and maintain persistent project state.

The system works when a church arrives with a complete archive or with nothing beyond one knowledgeable person willing to talk.

## Research-informed, not ecclesial

The framework synthesizes recurring church-website guidance about visitor questions, information hierarchy, essential pages, search fundamentals, accessibility, and ongoing ownership. It has opinions about effective websites, not about the right theology, denomination, worship style, ministry model, or way to do church.

The church supplies the facts, beliefs, practices, and decisions. The framework helps communicate them clearly so an outside visitor can understand the church, determine whether it may be a good fit, and take an appropriate next step. The goal is truthful clarity, not persuasion through generic promises.

The [church and faith journeys](playbook/06-church-and-faith-journeys.md) describe how a website helps people connect with a church and how it can support the church’s work of accompanying people as they follow Jesus.

## Start here

### I want to understand the human process

Start with [the flow from conversation to website](playbook/README.md#from-conversation-to-website) and the [essential website map](playbook/07-essential-website-map.md). For facilitation, use the [human-facing assets](playbook/00-human-facing-assets.md) and the [interview guide](playbook/01-interview-guide.md).

Use the [page templates and Diakonos previews](templates/page-layouts/README.md) when turning approved Church DNA into copy and reviewing how the pages fit together.

### I want to connect my AI agent

Point the agent to [AGENTS.md](AGENTS.md) and ask it to use [`$run-church-website-project`](skills/run-church-website-project/SKILL.md).

Example:

> Read AGENTS.md and use the run-church-website-project skill. Start a church website project with me. Do not ask me to fill in a template first; lead a short setup conversation, record my answers, accept unknowns, initialize the private workspace, and tell me the next useful action.

You can paste that without adding a church name or website URL. The agent will ask for the church name, project type, current site, goals, people, source materials, constraints, workspace location, and interview setup as part of initialization.

When the church has completed an interview, hand the agent the authorized transcript in the private project. Use the [agent handoff contract](playbook/04-adaptive-skill-architecture.md#one-workflow-one-or-more-agents) to carry it through review, copy, and layout. Any stage can also be done or revised by a person.

Using T3 Code? Follow the [T3 project kickoff](playbook/README.md#t3-project-kickoff) for the private Git workspace, client email intake, and handoff between threads.

### I want to create a private church workspace

```bash
node scripts/create-church-project.mjs \
  --name "Grace Church" \
  --out ../grace-church-website
```

The resulting directory contains the project state, coverage matrix, source folders, DNA library, strategy, copy, design, build, and launch structure. If you use Git, keep the working repository private.

## Public toolkit, private projects

Do not store church transcripts, contact routing, account information, internal disagreements, unpublished beliefs, or other private project material in this public toolkit repository.

```text
church-website-blueprint/     Public framework and releases
grace-church-website/         Private project pinned to a framework version
another-church-website/       Separate private project
```

Each generated project records the toolkit version used to create it. Framework improvements are proposed here; church-specific work stays in that church's workspace.

### Give the church access to its working files

The website builder sets up a private shared archive at kickoff and gives a named church contact access during the project. Choose a service where the builder can set up the workspace quickly and hand over administration and the complete archive to the church. Use the church’s existing service if it fits. Keep a source index there so the church can find original photos, shared documents, and transcripts alongside the drafts and approvals it needs to review. If you also use a private Git repository, link to the archive from the project notes.

At handoff, verify that the church contact can manage access and retrieve and export the files independently of the builder’s account. If the setup uses GitHub Projects or another project board, check where the original files live and include that storage in the handoff.

Give each call participant access to that call’s transcript when it is ready. Share the link in the usual follow-up and scope access to the people on that call. Keep a public site repository optional. If the church wants one, publish only approved release files, including media cleared for distribution through the repository.

## Repository map

```text
├── AGENTS.md                     Entry point for repository-aware agents
├── docs/                         GitHub Pages human guide
├── playbook/                     Canonical long-form process documentation
├── skills/
│   └── run-church-website-project/
│       ├── SKILL.md              Portable agent entry point
│       └── references/           Mode-specific agent instructions
├── templates/church-project/     Private project starter
├── scripts/
│   └── create-church-project.mjs Deterministic project initializer
└── .github/                      Contribution and issue templates
```

## Versioning

The toolkit uses semantic versioning:

- **Patch:** corrections and non-breaking clarification.
- **Minor:** new optional assets, questions, modes, or templates.
- **Major:** breaking changes to required artifacts, state, or workflow contracts.

Church projects pin the exact toolkit version in `workflow-lock.yml`. See [VERSIONING.md](VERSIONING.md).

Current version: **0.1.0**

## Publishing the guide

The `docs/` directory is ready for GitHub Pages. After creating the GitHub repository:

1. Open **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/docs`.
4. Save.

No client or church project material should be copied into `docs/`; GitHub Pages is public.

For a local preview:

```bash
node scripts/build-docs-preview.mjs
python3 -m http.server 4173 --directory _site
```

See [GITHUB-SETUP.md](GITHUB-SETUP.md) for repository, Pages, Project, branch protection, and first-release setup.

## Contributing

Field experience should improve the framework without silently changing its promises. See [CONTRIBUTING.md](CONTRIBUTING.md) and use the issue templates for field reports, corrections, and proposals.

## License

This project is available under the [MIT License](LICENSE). You may use, modify, and redistribute it subject to that license.
