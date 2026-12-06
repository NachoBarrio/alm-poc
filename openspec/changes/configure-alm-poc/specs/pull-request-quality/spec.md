# Spec Delta

## Purpose

Give a single POC owner an account-free, repeatable quality result for the current pull request revision before merging delivery changes.

## ADDED Requirements

### Requirement: Account-free quality checks
The system SHALL compile the existing solution, lint web resources and execute existing unit tests without AI accounts, external code-analysis services or analysis API keys.

#### Scenario: Quality checks run with only GitHub access
- **WHEN** a contributor opens a PR against `develop` or `main`
- **THEN** compilation, lint and tests run without Dataverse credentials or external analysis credentials

### Requirement: Current revision validation
The system SHALL validate PRs when opened, reopened or updated and SHALL associate the required quality result with the current revision, including an automated capture commit.

#### Scenario: Contributor updates a PR
- **WHEN** a contributor pushes another commit to an open PR
- **THEN** the previous revision's successful result does not satisfy the current revision's required check

#### Scenario: Automation updates a PR
- **WHEN** capture automation adds a commit using GitHub's built-in token
- **THEN** quality checks validate that revision after the owner approves the queued workflow runs
- **AND** the automation's update does not start another capture loop

### Requirement: Failed checks prevent merging
The system SHALL prevent merging a PR into either protected branch while its current required quality check is failed, missing, cancelled or awaiting approval.

#### Scenario: Lint fails
- **WHEN** the current PR revision violates the configured lint rules
- **THEN** the quality result fails and merging remains blocked

#### Scenario: Automated checks await approval
- **WHEN** GitHub queues checks for an automated PR update in an approval-required state
- **THEN** the PR cannot merge until those checks are approved and succeed

### Requirement: Quality has no deployment privileges
The quality step SHALL use read-only repository access and SHALL not obtain environment secrets or perform Dataverse operations.

#### Scenario: A fork submits a PR
- **WHEN** a fork opens a PR against a protected branch
- **THEN** quality checks can run without release, capture or deployment credentials
- **AND** feature capture does not run for that fork

### Requirement: Report the scope of validation honestly
The quality result SHALL distinguish successful execution of the test command from proof of functional coverage when no tests exist.

#### Scenario: The code base contains no tests
- **WHEN** the existing test command succeeds with no discovered tests
- **THEN** the result reports that fact and does not claim the POC's functional or deployment behavior was tested
