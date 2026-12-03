<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img src="assets/banner-light.svg" alt="Rubén Muñoz Quirós, Computer Engineering at UPV, Valencia">
</picture>

Final-year Computer Engineering student at UPV (Valencia), on the Software Engineering track. Most of what I know comes from building things that run: a startup product with two classmates, a linter published on npm, a server in my flat that keeps three services alive.

### Now

**[Booost](https://github.com/Ballenarcas/12.05-booost)** — Fitness and nutrition app. React 19 and TypeScript on the front, FastAPI and Supabase behind. Course project, team of four.

**[optiquery-linter](https://github.com/rubenmuqui/optiquery-linter)** — Static analysis for TypeScript that flags slow or dangerous database code (N+1, unbounded `findMany`, `SELECT *`, `UPDATE` without `WHERE`) before it reaches review. Solo project. Parses with ts-morph and node-sql-parser; never connects to a database. On [npm](https://www.npmjs.com/package/optiquery-linter).

### Selected work

| Project | What it does | Stack |
|---|---|---|
| [BiciCampus](https://github.com/Fog-coder/bicicampus-hackathon) | Campus bike and scooter sharing, built through an agent system: agent roles and contracts, human gates, one OpenSpec change per user story, cost budgeted by a hook. **2nd of 7 teams** at the NTT DATA x UPV hackathon. Team of four. Cost was kept down on purpose: a small model where the task is bounded, specs closed before code, a hook that stops the spend. It came out at $1.40 per story | TypeScript, OpenSpec, Claude Code |
| [Votify](https://github.com/Rikyola7w7/Votify_Microslop_-M11.05-) | Contest voting with categories, jury and live ranking. Course project, team of four | Java, Spring Boot, Vaadin, PostgreSQL |
| [MercadITo](https://github.com/Ballenarcas/MercadonaIT-Aceituna) | From shopping receipt to recipe in twelve hours. Mercadona IT hackathon | FastAPI, React, TypeScript |
| [vintedBot](https://github.com/rubenmuqui/vintedBot) | Watches Vinted searches and pings Telegram. Honest warning: Vinted's defences block part of it, and the README says so | Python, Telegram |

### How I work

- I read the code before writing any. Most of the cost of a query, or a bug, is visible before running anything.
- Tests come before the fix when the bug is reproducible, and after when I still do not understand it.
- Decisions get written down with the reason, in the repo. In six months I will not remember why the pattern was there.

### Tools

Python, Java, TypeScript, C#, SQL · FastAPI, Spring Boot, Node.js · PostgreSQL, Supabase, Prisma, JPA · Linux, Docker, GitHub Actions · pytest, JUnit, Vitest

### Reach me

[munozquirosruben@gmail.com](mailto:munozquirosruben@gmail.com) · [LinkedIn](https://www.linkedin.com/in/ruben-munoz-quiros/) · Valencia, Spain
