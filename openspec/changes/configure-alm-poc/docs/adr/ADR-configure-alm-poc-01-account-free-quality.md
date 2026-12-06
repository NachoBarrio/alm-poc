# ADR-configure-alm-poc-01. Account-free code quality

- Status: Proposed
- Date: TBD until accepted
- Change: configure-alm-poc
- Supersedes: None
- Requirements: pull-request-quality: Account-free quality checks; Quality has no deployment privileges; Report the scope of validation honestly

## Context

The bootstrap already compiles and lints with the local toolchain. The supplied prototype instead requires Anthropic and GitGuardian accounts. The user explicitly requires the simplest POC quality step without an AI connection. Native GitHub secret protections are already enabled.

## Decision

Use compilation, lint and unit tests as the quality gate, with read-only repository access and no environment credentials. Do not send code to an external analysis service.

## Alternatives considered

- Existing prototype services: require additional credentials and transmit content.
- Power Apps Checker: a separate online validation capability not needed for this account-free code gate.
- Only manual review: cannot provide a repeatable compilation or lint result.

## Consequences

- Positive: quality runs using the existing toolchain and GitHub account.
- Negative: this is not AI review, functional acceptance or proof of exhaustive security coverage.
- Follow-up: add focused tests when delivery guard logic is introduced and report absent functional coverage honestly.

## Revisit when

The POC becomes a multi-person or production delivery system with separately approved analysis requirements.
