# ADR-configure-alm-poc-02. Native GitHub delivery governance

- Status: Proposed
- Date: TBD until accepted
- Change: configure-alm-poc
- Supersedes: None
- Requirements: repository-governance: Protected delivery branches; Explicit authorization of sensitive operations; solution-promotion: Review Core exports before promotion; Candidate-specific PRE evidence

## Context

The public repository supports protected branches and environment approvals. The supplied prototype pushes Core sources directly to `develop`, shares repository credentials and accepts an editable PRE marker. No live Dataverse target is configured.

## Decision

Use PRs, required checks, merge ancestry and environment-scoped authorization as the delivery boundary. Verify PRE acceptance against evidence from its successful workflow run, not release-note text.

## Alternatives considered

- Direct bot pushes and branch bypass: contradict the reviewed-source boundary.
- A separate GitHub App or PAT: removes bot-run approval but adds an unnecessary identity for this POC.
- A repository-wide credential: is available outside the intended environment boundary.
- Independent approval: impossible when the POC has one participant.

## Consequences

- Positive: native GitHub state records reviewed source and explicit PRO authorization without another account.
- Negative: bot-created PR workflows need owner approval; self-approval is not separation of duties; expired evidence blocks promotion.
- Follow-up: confirm live credential scope separately and authorize only synthetic public content before any capture or deployment.

## Revisit when

The repository gains independent reviewers, real production credentials or a requirement for stronger provenance.
