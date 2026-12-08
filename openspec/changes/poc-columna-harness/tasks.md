# Tasks

Execute one task at a time, explaining its action and obtaining the requested human approval before execution. No task is complete merely because its command succeeded: retain its verification evidence in the PR or candidate release.

Before the first tracked task, follow the harness prerequisites: pull and verify both human gates at their reviewed commits, confirm the DEV identity, publisher and privileges, then create `feature_PocColumnaHarness` with `dv-solution`, version `1.0.0.0`, unmanaged and publisher `poc`. Stop if any check fails; do not create the solution during planning.

## 1. DEV schema and form (POC task 10)

- [ ] 1.1 [dataverse-schema] Read the fresh Account metadata and Information form baseline; with explicit data-write permission create the pre-change synthetic fixture in docs/verification.md, and verify that it predates the column and the proposed column is absent.
- [ ] 1.2 [dataverse-schema] Create `poc_AlmValidationNote` in the feature solution with the D-01 constraints using the official metadata skill; read it back and verify logical name, String/text format, optionality, English label and maximum length 100.
- [ ] 1.3 [model-driven-form] Add the existing Information form and necessary dependencies to the feature solution, insert the D-02 note control and publish Account; verify V-05 and V-07, including one bound control and unchanged existing layout.
- [ ] 1.4 [dataverse-data] Execute V-01 through V-04 and V-06 using the authorized synthetic fixture and official SDK; retain exact outcomes and verify successful persistence, length rejection without overwrite and backward compatibility.
- [ ] 1.5 [solutions] Create `.alm\features\poc-columna-harness.json` for `feature_PocColumnaHarness`; verify workflow name resolution, export/unpack generated DEV source to `solutions\feature_PocColumnaHarness`, inspect column/form membership and commit/push the validated source without a ZIP or secrets.

## 2. Review, capture and BUILD (POC tasks 11-12)

- [ ] 2.1 [alm-delivery] After human authorization open the feature PR to `develop` and observe WF1; verify build, lint and tests pass and capture exists at `solutions\features\feature_PocColumnaHarness`, then pull and review the captured column/form commit before requesting merge.
- [ ] 2.2 [alm-delivery] Before merge have the human capture BUILD's form baseline and authorize/create its predeployment fixture; after review and merge authorization observe WF2, then verify the unmanaged feature version and V-08 without direct agent metadata writes outside DEV.

## 3. Core candidate and PRE (POC tasks 13-15)

- [ ] 3.1 [alm-delivery] Have the human compose `POC_Esquema`, `POC_Procesos` and `POC_Interfaz` in BUILD using Solution Component Mover; inspect feature membership and dependencies, verify schema-before-interface order and avoid adding a process solely to fill the third Core.
- [ ] 3.2 [alm-delivery] After authorization run WF3 with an unused four-part version; verify the three managed packages, SHA256SUMS.txt, candidate release and Core source commit include the column/form and dependencies, and retain their identifiers and hashes.
- [ ] 3.3 [alm-delivery] Have the human capture PRE's form baseline and authorize/create its predeployment fixture before running WF4; after authorization verify package hashes, managed PRE versions and V-08, then record separate human functional PRE acceptance before any PRO authorization.

## 4. PRO and complete-cycle acceptance (POC tasks 16-17)

- [ ] 4.1 [alm-delivery] Have the human capture PRO's form baseline and authorize/create its predeployment fixture; after promotion of `develop` to `main` and PRO approval observe WF5 for the same candidate, verifying its main ref, PRE evidence, unchanged hashes and managed PRO versions.
- [ ] 4.2 [alm-delivery] Have the human verify PRO V-08 and record functional acceptance; verify release finalization, the `prod/<version>` tag and the complete chain of reviewed commits, WF1-WF5 runs, versions, hashes and scenario evidence before declaring the POC successful.

## Workflow follow-up

- After all tracked tasks are complete, use the separate OpenSpec archive workflow to sync `account-alm-validation`, preserve approval.md and archive this change.
- Follow the archive knowledge-library review, with human acceptance of qualifying glossary/project-fact edits; no change ADR is currently proposed.
- Verify the archived capability has its Purpose and scenarios and that the delivery evidence remains linked. Do not replace functional acceptance with archive or workflow success.
