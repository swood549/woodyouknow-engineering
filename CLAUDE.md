@AGENTS.md

# Wood You Know Engineering

## Project Purpose

A personal engineering leadership publication by Scott Wood, focused on engineering leadership, engineering excellence, reliability, AI, product strategy, and lessons learned.

The website should establish credibility with engineering executives, technology leaders, recruiters, and engineering professionals.

## Technology Stack

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- GitHub for source control
- Vercel for hosting and continuous deployment
- Markdown/MDX for future article publishing

## Design Direction

Executive editorial website with a personal touch.

The site should feel sophisticated, timeless, approachable, and intellectually credible. It should not resemble a generic developer portfolio or corporate SaaS landing page.

### Color Palette

- Ivory: #F8F7F3
- Charcoal: #202722
- Forest Green: #294B3D
- Sage: #89998A
- Bronze: #B28A58

### Typography

- Headlines: Playfair Display
- Body: Inter
- Generous whitespace
- Strong editorial typography
- Minimal decorative elements

## Engineering Standards

- Use TypeScript with strong typing.
- Prefer reusable, focused React components.
- Prefer server components unless client-side behavior is required.
- Follow existing Next.js and Tailwind conventions.
- Maintain responsive desktop, tablet, and mobile layouts.
- Follow accessibility and semantic HTML best practices.
- Avoid unnecessary dependencies and overengineering.
- Preserve SEO and performance.
- Do not introduce databases, authentication, or a CMS without approval.
- Do not fabricate articles, biography details, or professional accomplishments.
- Do not expose proprietary employer information.

## Development Workflow

1. Review existing code before making changes.
2. Explain the proposed implementation.
3. Identify files that will be modified.
4. Wait for approval before substantial architectural changes.
5. Implement only the requested scope.
6. Run every check in Mandatory Validation.
7. Summarize changes, risks, and validation results.
8. Do not commit, push, merge, or deploy without explicit approval.

## Mandatory Validation

Every milestone must pass all of these checks before it is committed, and again before it is merged:

1. `npm run lint`
2. `npm test`
3. `npm run build`
4. `npx tsc --noEmit` (after the build, which generates the route types it needs)
5. `npm audit`

- A check passes only if its command exits with code 0.
- A failed or skipped check means the milestone must not be approved for merge.
- Fix the cause of a failure. Do not disable, weaken or bypass a check to make it pass.
- If the code changes after validation, run all the checks again.
- Report the result of every check, including failures, in the completion report.

GitHub Actions runs the same checks on every pull request to `main` and every push to `main` (`.github/workflows/validate.yml`). It does not replace running them locally before a commit. Do not merge while its `validate` check is failing or still running. Keep the workflow and this list in step.

## Human Accountability

All AI-generated code must remain understandable, maintainable, and reviewable by the project owner.

Explain important technical decisions and identify any assumptions or unresolved issues.

The project owner retains final responsibility for all changes.
