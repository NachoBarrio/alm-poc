# Spec Delta

## Purpose

Make branch changes and deployments observable and explicitly authorized in a public, single-person GitHub POC without exposing credentials.

## ADDED Requirements

### Requirement: Protected delivery branches
The repository SHALL protect `main` and `develop` with PR-based changes, current required quality checks, conversation resolution and no force pushes, deletion or administrator bypass.

#### Scenario: A direct push targets develop
- **WHEN** a human or automation attempts to push directly to protected `develop`
- **THEN** GitHub rejects the change rather than bypassing the PR process

### Requirement: Single-person review policy
The repository SHALL require no independent PR approval for this single-person POC. The owner SHALL manually inspect changes before merging; automated checks do not constitute functional or technical approval.

#### Scenario: The owner authors a PR
- **WHEN** the owner reviews their own PR and all required checks succeed
- **THEN** GitHub permits merging without an impossible requirement to approve their own PR

### Requirement: Preserve delivery ancestry
The repository SHALL use merge commits for PRs and SHALL preserve `main` and `develop` after merging, so candidate source commits remain traceable into the production branch.

#### Scenario: Core sources are merged
- **WHEN** a Core export PR merges into `develop` and `develop` later merges into `main`
- **THEN** the candidate source commit remains an ancestor of both merge results

### Requirement: Environment restrictions
The repository SHALL provide DEV, BUILD, PRE and PRO environments. DEV SHALL permit approved same-repository feature PR capture; BUILD SHALL permit delivery from `develop` or `main`; PRE and PRO SHALL permit manual deployment workflows from `main` only.

#### Scenario: Deployment uses an unauthorized branch
- **WHEN** a deployment job targets PRE or PRO from another branch
- **THEN** GitHub prevents the job from accessing that environment

### Requirement: Explicit authorization of sensitive operations
DEV capture and BUILD export SHALL require owner approval before publishing sources or packages. PRO SHALL require owner approval before deployment, allow self-approval for this POC, and disallow administrator bypass.

#### Scenario: The owner initiates PRO deployment
- **WHEN** the owner starts the PRO workflow from `main`
- **THEN** the PRO job waits for their explicit environment approval before using credentials
- **AND** that approval is identified as single-person authorization, not independent review

### Requirement: Scoped credentials and permissions
Dataverse credentials SHALL be stored only in their target GitHub environment. Workflows SHALL default to read-only access and grant write access only to jobs that need it. Missing configuration SHALL stop an operation before it changes Dataverse or publishes a candidate.

#### Scenario: DEV is not configured
- **WHEN** feature capture starts without confirmed DEV settings or credentials
- **THEN** it fails before attempting export or publishing sources

### Requirement: Public-content boundary
The repository, release assets and logs SHALL contain only synthetic or anonymized POC content. Native GitHub secret scanning and push protection SHALL remain enabled; workflow logs SHALL mask environment details and credentials.

#### Scenario: Real client content is supplied
- **WHEN** a proposed capture would publish real client metadata, personal information or credentials
- **THEN** the owner rejects publication and resolves the content outside the public repository
