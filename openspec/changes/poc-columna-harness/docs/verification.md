# Verification and delivery

## Scope and safety

This document is a plan, not proof of execution. Track progress only in tasks.md; retain actual evidence in the reviewed PR and candidate release, with identifiers and links but no credentials or existing record contents.

DEV is resolved from `.power-platform/project.json`. Other targets are resolved from their GitHub environment variables. Before each target operation, verify its environment and tenant. Metadata writes by the agent are DEV-only; humans and the existing workflows perform delivery beyond DEV.

The selected interfaces are official Dataverse CLI, SDK and PAC. MCP is optional. Use the Dataverse plugin authentication helper and its attribution rather than writing a new token flow. Any required helper provisioning belongs to the implementation/setup phase, not hand-written solution XML.

Both approval lines must name a reviewed commit. Only a person approves them. Before the first metadata task, pull and verify each approved artifact set against that commit as specified by the project gates. Conversation approval of the idea is not a substitute for approval.md.

## Functional cases

Use an explicitly authorized synthetic Account named `ALM POC synthetic account`. Never modify an existing real account for a test. A pre-change fixture must exist before metadata introduction to verify backward compatibility. In target environments, the human creates or authorizes its equivalent before deployment.

| Case | Spec scenario | Input or inspection | Expected evidence |
| --- | --- | --- | --- |
| V-01 | Save without a note | Valid synthetic Account, note omitted | Save succeeds; reread returns no note value |
| V-02 | Save and read a note | `ALM POC validation` | Reread returns the exact note |
| V-03 | Maximum length | Exactly 100 ASCII `A` characters | Save and reread retain 100 characters |
| V-04 | Excessive length | Stored V-02 note; attempt 101 ASCII `A` characters | Failure is reported; reread still returns V-02 note; record the rejection layer |
| V-05 | Inspect the published form | Information main form, General / Account information | Published definition has one bound editable control; designer/preview shows the label and optional field |
| V-06 | Existing account remains usable | Authorized fixture created before the column; update its synthetic name only | Save succeeds; unrelated synthetic values remain; note remains empty |
| V-07 | Existing form controls remain | Compare pre-change and post-change layout structures | No removed or changed existing controls, tabs or sections; only one new control |
| V-08 | Validate a delivered feature | After accepted delivery in BUILD, PRE and PRO | Same logical/schema name, String/text format, optionality, length and published control placement; V-01 through V-07 evidence for the target baseline |

The designer/preview is not an app save/reopen test. SDK record verification is not a claim of UI navigation coverage. No record data is expected in exported solution packages. Cleanup of test records is a separate human operation, never automatic deletion.

## Task 10: DEV preparation

1. Verify the gates and fresh environment identity, publisher `poc` and absence of `feature_PocColumnaHarness`; create that unmanaged solution at version `1.0.0.0` only after approval.
2. Read the current Information form and Account metadata. Obtain permission for the synthetic fixture and capture its baseline before introducing the column.
3. Create the column in the feature solution; add the existing form and its necessary dependencies without adding all Account assets indiscriminately.
4. Publish the Account changes and execute V-01 through V-07. Read actual metadata back, including the accepted logical name and constraints.
5. Add `.alm\features\poc-columna-harness.json` with `solutionUniqueName` equal to `feature_PocColumnaHarness`. This is necessary: the workflow fallback branch name contains hyphens and cannot serve as the solution unique name.
6. Export/unpack generated source to `solutions\feature_PocColumnaHarness` as the DEV solution standard requires; remove only the specifically generated temporary ZIP. Commit and push after the DEV requirement checks pass.

Local export and pipeline capture are separate existing conventions. WF1 additionally captures into `solutions\features\feature_PocColumnaHarness`; WF2 consumes that location. Do not replace either convention or change workflows in this feature. Verify that both captures represent the intended column and form, not that independently exported ZIP files are byte-identical.

## Tasks 11-17: delivery evidence

| POC task | Human-approved action | Evidence required before continuing |
| --- | --- | --- |
| 11 | Open PR from `feature/poc-columna-harness` to `develop`; run WF1 on open/reopen | Build/lint/tests succeed; DEV capture includes the feature and form; captured commit is reviewed |
| 12 | Merge the reviewed feature PR; allow WF2 to import BUILD | Run succeeds; unmanaged feature exists in BUILD; verify V-08, not only solution presence |
| 13 | Human composes the three Core solutions with Solution Component Mover | Existing `CORE_SOLUTIONS` order is `POC_Esquema POC_Procesos POC_Interfaz`; column and form reach the appropriate schema/UI containers with dependencies; no automation added merely to populate POC_Procesos |
| 14 | Execute WF3 with an unused four-part version, initially `1.0.0.1` if still available | Three managed ZIPs, SHA256SUMS.txt, Core source commit and candidate release `v<version>`; inspect column/form and dependency composition |
| 15 | Execute WF4 for that candidate; inspect PRE | Hashes and managed versions match; V-08 passes; human records functional PRE acceptance separately from WF4's automatic PRE OK marker |
| 16 | Human promotes `develop` to `main`, then authorizes WF5 and the PRO environment gate | Same accepted version and hashes; functional PRE acceptance reviewed before authorization; WF5 executes from main |
| 17 | Inspect PRO and finalize POC evidence | V-08 passes; managed versions match; production tag `prod/<version>` and release link exist; human records functional PRO acceptance separately from PRO OK |

Do not open the feature PR until DEV and its source capture are ready: WF1 capture runs on opened/reopened, not synchronize, although quality checks run on synchronize. After WF1's bot capture, pull and inspect the actual captured commit before merging.

For each stage retain the commit, workflow run link, solution names/versions, candidate version, package hashes, scenario outcomes and human acceptance. Import success, PRE OK, PRO OK and the production tag are delivery observations, not substitutes for scenario evidence.

## OpenSpec closure

Keep the change open while its delivery verification tasks remain incomplete. After all task checkboxes are backed by evidence, use the separate archive workflow to sync `account-alm-validation` into the main specs and archive the change with its approval record.

Perform the required knowledge-library review at archive: move any accepted change ADRs (none proposed), review missing business glossary terms and genuine project-fact changes, and show any proposed glossary/project edits for human acceptance. Do not write a task log into the knowledge library. Archive is the subsequent workflow, not a checkbox that would have to complete before its own prerequisites.
