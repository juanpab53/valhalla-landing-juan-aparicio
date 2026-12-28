# Git Worflow (GitFlow)

## Purpose

Defines how Valhalla Landing is developed, integrated, release, and fixed using GitFlow.

## Permanent Branches

| Branch | Role | Rules |
| --- | --- | --- |
| `main` | Stable/production-ready code. Deployed/releasble state. | No direct commits or pushes. Changes only via approved PR from `release/*` or `hotfix/*`. Taged on release. |
| `develop` | Integration branch for next release. | No direct commits or pushes. Changes only via approves PR from `feature/*`, `fix/*`, `docs/*` or `release/*` merge-back. |

`develop` is created from `main` and must always be based on the project's stable state.

## Temporary Branches

| Type | Naming | Created from | Merged into | Purpose |
| --- | --- | --- | --- | --- |
| Feature | `feature/<short-kebab-description>` | `develop` | `develop` | New functionality/refactor work. |
| Fix | `fix/<short-kebab-description>` | `develop` | `develop` | Non-urgent bug fixes found during development. |
| Docs | `docs/<short-kebab-description>` | `develop` | `develop` | Documentation-only changes. |
| Release | `release/<version>` | `develop` | `main` and `develop` | Release preparation, versioning, final checks. |
| Hotfix | `hotfix/<short-kebab-description>` | `main` | `main` and `develop` | Urgent production fix. |

### Naming rules

- Lowercase kebab-case: `feature/baseline-audit`, `fix/mobile-menu-overflow`.
- Short, descriptive, no spaces, no uppercase.
- One purpose per branch.

## Conventional Commits

All commits must follow:

```text
    <type>(<optional-scope>): <short description>
```

### Allowed types

- feat: new feature
- fix: bug fix
- docs: documentation only
- style: formatting/style (no logic change)
- refactor: code restructuring (no behavior change)
- test: tests
- chore: maintenance/tooling/config
- ci: CI/CD changes

### Examples

- docs: add repository baseline audit
- fix(css): correct broken spacing tokens
- feat(pricing): add pricing section layout

### Rules

- Use imperative mood (add, fix, update), not past tense.
- Keep subject concise.
- One logical change per commit.
- Do not mix unrelated changes.

## Pull Request Workflow

1. Sync base branch: git checkout develop && git pull origin develop.
2. Create a branch using the naming convention.
3. Make small, focused commits (Conventional Commits).
4. Push branch and open a PR into develop (or main for release/hotfix per table).
5. Complete PR template/description: summary, scope, evidence, acceptance criteria, testing.
6. Request review (minimum 1 approval).
7. Address review comments with new commits (no force-push unless agreed).
8. Merge only after approval and checks pass.
9. Delete the temporary branch after merge (remote and local).

## Merge rules

- No direct commits/pushes to main or develop.
- Prefer Squash & Merge for feature/fix/docs branches to keep history clean.
- Use Merge Commit for release/*and hotfix/* when merge-back traceability matters.
- PR title should also follow Conventional Commits when squash-merging.

## Release & Hotfix Flow

### Release

1. `release/<version>` from develop.
2. Final fixes/docs/version updates only.
3. PR to `main`, merge, tag (`vX.Y.Z`).
4. Merge back into `develop.`
5. Delete `release/*.`

### Hotfix

1. `hotfix/<name>` from main.
2. Fix + verify.
3. PR to `main`, merge, tag if needed.
4. Merge back into `develop`.
5. Delete `hotfix/*`.

## Definition of Done (workflow)

- Work is on a correctly named temporary branch.
- Commits follow Conventional Commits.
- PR opened to the correct target branch.
- Review completed and approved.
- Temporary branch deleted after merge.
- `main`/`develop` remain protected from direct changes.
