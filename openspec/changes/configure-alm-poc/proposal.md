# Proposal

## Why

The repository has a working Power Platform harness but no delivery workflows or GitHub environments. Adapt the supplied ALM prototype into a small, public, anonymized POC that demonstrates DEV to BUILD to PRE to PRO without an AI service account.

## What Changes

- Replace the prototype's Anthropic and GitGuardian jobs with compilation, lint and existing unit tests. Retain GitHub's already-enabled secret scanning and push protection; do not introduce external analysis services.
- Adapt the five workflows for feature capture, BUILD import, Core export, PRE deployment and PRO deployment.
- Revalidate the latest PR revision after automated capture, including GitHub's required approval of workflow runs triggered by the built-in token.
- Export Core sources through a PR rather than pushing directly to protected `develop`.
- Configure DEV, BUILD, PRE and PRO as GitHub environments, with environment-scoped credentials and explicit deployment restrictions.
- Protect `main` and `develop` with required quality checks and PR-based changes. Use merge commits to preserve candidate ancestry.
- Require a manual PRO environment approval by the repository owner. This single-person POC allows self-approval and is not independent review.
- Keep public sources, release assets and evidence synthetic or anonymized. Leave all Dataverse URLs and credentials unset until separately confirmed.
- Document setup, acceptance and the distinction between this configuration increment and the subsequent live POC execution.

## Capabilities

### New Capabilities

- `pull-request-quality`: account-free quality checks and revalidation of the current PR revision.
- `repository-governance`: protected branches, scoped GitHub permissions and approved environments for a single-person public POC.
- `solution-promotion`: feature capture and promotion of the same verified managed candidate from BUILD through PRE to PRO.

### Modified Capabilities

None. The repository has no existing capability specifications or deployed workflows.

## Impact

- GitHub Actions workflows and the PAC composite action, adapted from the supplied prototype; the original folder remains unchanged.
- GitHub settings for branches, merge methods, workflow permissions and environments.
- The existing Common and WebResources projects, only as inputs to quality checks; no new functional application code.
- POC feature metadata and change-local operational documentation.
- No additional AI accounts, GitHub Apps, personal access tokens or analysis API keys.
- No Dataverse provisioning, publisher creation, schema changes or live deployments in this configuration increment. DEV and the other runtime targets remain pending.
- The harness identity remains `coreSolution: none`; the pipeline's three BUILD Core solutions are a separate catalog, not a claim that a DEV Core exists.
