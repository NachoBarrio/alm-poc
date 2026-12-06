# Spec Delta

## Purpose

Move a minimal synthetic feature through DEV, BUILD, PRE and PRO while preserving reviewed source, candidate identity and the exact accepted managed packages.

## ADDED Requirements

### Requirement: Validated configuration
Delivery workflows SHALL reject invalid solution identifiers, invalid four-part versions and incomplete or duplicate Core catalogs before modifying an environment. The catalog SHALL contain exactly three ordered solutions: Schema, Processes and Interface.

#### Scenario: The Core catalog is empty
- **WHEN** export or deployment starts without the complete catalog
- **THEN** it fails rather than reporting success after performing no imports

#### Scenario: An identifier contains path traversal
- **WHEN** an input solution name contains path separators or traversal
- **THEN** it is rejected before file, export or import operations

### Requirement: Reviewed feature capture
The system SHALL capture an unmanaged feature from confirmed DEV only for a same-repository feature PR into `develop`, after quality succeeds and the owner authorizes capture. It SHALL update only that PR branch and SHALL not push if the PR revision has changed during capture.

#### Scenario: Capture succeeds
- **WHEN** a valid feature PR receives owner authorization
- **THEN** its unmanaged source is committed to that feature branch and the new revision requires quality validation

#### Scenario: The feature branch advances during capture
- **WHEN** another commit arrives before the capture push
- **THEN** the stale capture stops without overwriting the newer branch state

### Requirement: Import the merged feature into BUILD
The system SHALL pack and import the captured unmanaged source from the actual merged feature commit into BUILD. Missing captured source SHALL stop the operation.

#### Scenario: A feature PR merges
- **WHEN** a captured feature merges into `develop`
- **THEN** BUILD receives the source present in that merge commit

### Requirement: Review Core exports before promotion
Manual Core export SHALL version and export the three BUILD solutions, publish one candidate with managed packages and hashes, and propose source changes through a new PR into `develop`. It SHALL not push directly to a protected branch or promote an unmerged source commit.

#### Scenario: Core export completes
- **WHEN** the owner exports a new candidate version
- **THEN** a source PR and candidate identify the same source commit and version
- **AND** PRE deployment is blocked until that source commit is merged into `develop`

### Requirement: Verify the complete managed candidate
PRE and PRO SHALL use the candidate's original three managed packages. They SHALL reject a missing, extra, renamed or hash-mismatched package and SHALL not rebuild those packages between environments.

#### Scenario: A package is changed after PRE
- **WHEN** PRO verifies a candidate whose package bytes differ from the PRE evidence
- **THEN** deployment stops before import

### Requirement: Ordered imports and fail-fast verification
Deployments SHALL import Schema, Processes and Interface in that order, use an upgrade when a solution already exists, and stop at the first failure. Success SHALL require exact installed names and versions for all three solutions.

#### Scenario: The second import fails
- **WHEN** Processes fails to import
- **THEN** Interface is not imported and the deployment is not marked successful

### Requirement: Candidate-specific PRE evidence
Successful PRE deployment SHALL publish evidence linking the version, source commit, package hashes and successful PRE workflow run. Free-text release notes SHALL not be sufficient proof of acceptance.

#### Scenario: A release note contains PRE OK without evidence
- **WHEN** PRO is requested for a candidate with only that note
- **THEN** deployment is rejected before credentials are used for import

### Requirement: Authorized promotion to PRO
PRO SHALL require execution from `main`, an authorized owner, environment approval, successful matching PRE evidence and candidate source ancestry in `main`. Only successful verification of all three imports SHALL finalize the release and record a production tag.

#### Scenario: Candidate sources are not in main
- **WHEN** the owner requests PRO before the candidate source commit reaches `main`
- **THEN** deployment stops before import even if PRE succeeded

#### Scenario: Accepted candidate is deployed
- **WHEN** the authorized owner approves a verified candidate from `main` and all imports succeed
- **THEN** the release is finalized and its production tag records the deployed main revision

### Requirement: Separate configuration readiness from live acceptance
The configuration increment SHALL provide a runbook and verified GitHub setup without claiming live delivery success. Subsequent live POC acceptance SHALL require separately confirmed targets and recorded feature, PRE and PRO results.

#### Scenario: Dataverse targets remain unavailable
- **WHEN** workflows and GitHub settings are prepared but DEV is pending
- **THEN** configuration readiness is reported separately and live acceptance remains pending
