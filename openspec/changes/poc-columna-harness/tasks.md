# Tasks

Execute one task at a time, explaining its action and obtaining the requested human approval before execution. Check off a task only after its development verification passes and the outcome has been reported.

Before the first tracked task, follow the harness prerequisites: pull and verify both human gates at their reviewed commits, confirm the DEV identity, publisher and privileges, then create `feature_PocColumnaHarness` with `dv-solution`, version `1.0.0.0`, unmanaged and publisher `poc`. Stop if any check fails; do not create the solution during planning.

## 1. Account column and behavior

- [ ] 1.1 [dataverse-schema] Read the fresh Account metadata and Information form baseline; with explicit data-write permission create the pre-change synthetic fixture defined in docs/verification.md, and verify that it predates the column and the proposed column is absent.
- [ ] 1.2 [dataverse-schema] Create `poc_AlmValidationNote` in the feature solution with the D-01 constraints using the official metadata skill and publish the column change; read it back and verify logical name, String/text format, optionality, English label and maximum length 100.
- [ ] 1.3 [dataverse-data] Execute V-01 through V-04 and V-06 using the separate authorized synthetic fixtures and official SDK; report outcomes and verify persistence, length rejection without overwrite and existing-account compatibility before proceeding to the form.

## 2. Published Information form

- [ ] 2.1 [model-driven-form] Add the existing Information form and necessary dependencies to the feature solution and insert the D-02 note control; verify one bound, visible, editable control and no unrelated changes against the baseline.
- [ ] 2.2 [model-driven-form] Publish Account and execute V-05 and V-07 using the published form definition and designer/preview; verify label, optionality and placement, report results and confirm existing controls, sections and tabs are preserved.

## 3. Generated development result

- [ ] 3.1 [solutions] Export and unpack the validated DEV feature solution to the development-standard location `solutions\feature_PocColumnaHarness`; inspect generated column/form metadata and dependencies and remove only the specifically generated temporary ZIP.
- [ ] 3.2 [solutions] Review the development diff and V-01 through V-07 evidence against the approved spec and standards; verify no unrelated source, secrets or real record data are included, then commit and push the validated development result.

## Workflow follow-up

- After development tasks and required review are complete, use the separate OpenSpec archive workflow to sync `account-alm-validation`, preserve approval.md and archive this change.
- Follow the archive knowledge-library review, with human acceptance of qualifying glossary/project-fact edits; no change ADR is currently proposed.
- Verify the archived capability retains its Purpose and functional scenarios. Subsequent delivery is outside these tasks and is not an archive prerequisite.
