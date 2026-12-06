# Tasks

## 1. Delivery guards and PAC setup

- [ ] 1.1 [github-actions] Resolve and pin the stable action revisions, compatible .NET and Node runner versions, and PAC package version required by D1/D4; verify the selected versions against their official releases and the existing project engines.
- [ ] 1.2 [github-actions] Add focused standard-library Python tests for the D5/D6 guard contract before its implementation: invalid identifiers and versions, empty/duplicate catalogs, missing/extra/tampered packages, mismatched PRE evidence and exact solution name/version comparison; run them and confirm the intended failures.
- [ ] 1.3 [github-actions] Implement only the shared guards exercised by those tests in `.github/scripts/alm.py`, with tests in `.github/scripts/test_alm.py`; verify all tests pass without network calls or third-party Python packages.
- [ ] 1.4 [github-actions] Adapt `.github/actions/pac-setup/action.yml` with complete input descriptions, pinned tools, input validation, masking and explicit target authentication; verify missing-input failures occur before any auth command and that the action metadata parses.
- [ ] 1.5 [github-actions] Start `docs/runbook.md` inside this change with the exact environment variable/secret names, public-content boundary and pending runtime prerequisites; verify it contains no real tenant, URL or credential.

## 2. Account-free PR quality and feature integration

- [ ] 2.1 [github-actions] Replace the external jobs in `.github/workflows/pr-review-capture.yml` with `Code quality`, running the existing solution build, WebResources lint/tests and guard unit tests with read-only access and no environment; verify these commands locally and document their scope in the change runbook.
- [ ] 2.2 [github-actions] Add the D2 `Feature capture` job, same-repository/feature/base guards, DEV approval, safe solution mapping, approved-head comparison and normal push; verify guard cases and that bot synchronization validates quality without another capture.
- [ ] 2.3 [github-actions] Adapt `.github/workflows/build-import.yml` to use only the actual same-repository feature merge commit, validated captured source and explicit BUILD target; verify missing-source and ineligible-event guards without importing anything.
- [ ] 2.4 [github-actions] Document the required checks and **Approve workflows to run** step in the change runbook; verify the instructions match GitHub's current built-in-token behavior.

## 3. Candidate publication and verified promotion

- [ ] 3.1 [github-actions] Adapt `.github/workflows/core-export.yml` for owner-only dispatch from `main`, three ordered Core exports, a complete manifest, a candidate source commit and a new PR into `develop`; verify duplicate-version/configuration failures and that no command pushes directly to a protected branch.
- [ ] 3.2 [github-actions] Adapt `.github/workflows/deploy-pre.yml` for source ancestry, complete package/hash verification, ordered imports, exact JSON version checks and run-backed PRE artifacts/receipt; verify tampered-package and unsupported-response fixtures against the actual guards.
- [ ] 3.3 [github-actions] Adapt `.github/workflows/deploy-pro.yml` for owner/main restrictions, PRO approval, successful trusted PRE-run evidence, package equality and main ancestry; verify wrong-version, missing-evidence, wrong-run and wrong-branch failures and that finalization follows all import checks.
- [ ] 3.4 [github-actions] Complete the change runbook with feature capture, manual component movement in BUILD, Core source PR, PRE verification, main promotion and PRO authorization; verify every live step is marked pending until its prerequisites and evidence exist.

## 4. Publish and configure the repository

- [ ] 4.1 [github-actions] Add `.alm/features/poc-column.json` mapping `feature/poc-column` to `feature_PocColumn`, and record only the confirmed public repository URL in `.power-platform/project.json`; verify naming against the harness and keep DEV/tenant fields null.
- [ ] 4.2 [github-actions] With owner approval, commit and push the configuration branch and open its PR into `develop`; verify account-free CI succeeds and feature capture is skipped for this chore PR.
- [ ] 4.3 [github-actions] With separate owner approval for each merge, merge the configuration into `develop` and then promote it into `main`; verify the five workflows exist on the default branch and the commits retain ancestry.
- [ ] 4.4 [github-settings] Configure merge-commit-only delivery, retained long-lived branches, read-only default token permissions and Actions PR creation; read the settings back and verify they match D3.
- [ ] 4.5 [github-settings] Create DEV/BUILD/PRE/PRO with the D4 branch/reference restrictions and owner approval policies; verify PRO self-approval is allowed, administrator bypass is disabled, and no URL or secret has been invented.
- [ ] 4.6 [github-settings] Protect `main` and `develop` after their checks exist, requiring `Code quality`, `Feature capture`, current revisions and resolved conversations without administrator bypass, force pushes or deletion; verify both protection responses and protected branch flags.
- [ ] 4.7 [github-actions] Exercise a deliberate quality failure and a corrected success on a disposable chore PR, without merging the defective revision; verify its failed-check mergeability is blocked and record the corrected CI result plus settings readback as configuration evidence in the change runbook.

## Workflow follow-up

- Obtain human functional and technical approvals referencing the reviewed planning commit before starting any tracked task.
- At archive, move the accepted ADRs and propose the context updates required by the harness; do not edit fixed root documentation during apply.
- After configuration, confirm each live target, credential scope and synthetic component set, then run the POC under separate step-by-step authorization. Live delivery acceptance is not claimed by this configuration task list.
