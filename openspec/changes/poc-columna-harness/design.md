# Design

## Context

See proposal.md for motivation and the account-alm-validation delta for the behavior contract.

Read-only inspection on 2026-12-08 confirmed:

- The configured DEV is alm-dev. PAC, Dataverse CLI and Azure agree on its tenant; the official Python SDK can read its metadata.
- Account has 215 columns and no custom attributes. The proposed note is absent.
- DEV uses English as its base language (1033). Publisher `poc` exists with prefix `poc`; the feature solution does not exist.
- The active Information main form is customizable, although its base is managed. Its General tab contains Account information and the existing account controls.
- No Account workflows were returned. The bounded plugin-step inspection returned platform implementations, not an exhaustive audit of registered logic.
- System Administrator and System Customizer roles exist. No `poc_` environment-variable definitions or connection references were returned.
- The three active applications found are administrative applications, not a dedicated Account business application.
- There are no published OpenSpec capabilities or accepted project ADRs.
- Existing delivery captures an unmanaged feature, imports it into BUILD, and later deploys three managed Core packages. PRE/PRO success markers currently verify package hashes and installed solution versions, not the feature's functional scenarios.

The official skills are the operational reference. The Microsoft Learn search was declined, so external documentation review was not completed; no alternative search was used to bypass that decision. There is no topic-specific solutioning guide or form-development standard, so the common principles and development standards apply.

## Goals / Non-Goals

**Goals:**

- Use native column constraints and one existing form rather than custom business code.
- Keep the schema additive and existing account saves compatible.
- Distinguish delivery success from functional acceptance and make both observable.
- Use the official SDK/CLI path without making MCP availability a prerequisite.

**Non-Goals:**

- Add a business application solely to make the POC visible.
- Exercise every possible harness component type; this feature requires schema, form, solution lifecycle and delivery verification only.
- Redesign the existing workflows, add a Core process just to fill a package, or transfer business records between environments.
- Assign components to DEV containers here; branch-based placement follows the solution standards.

## Decisions

### D-01: Extend Account with native text metadata

Use `poc_AlmValidationNote` (`poc_almvalidationnote`), a single-line String column, optional (`RequiredLevel=None`), text format and explicit maximum length 100. Use the base-language display name "ALM validation note". Do not enable field security or add auditing for this synthetic POC field.

This serves optionality, length and compatibility requirements. Existing notes/description cannot demonstrate delivery of a new column, so the customization rung is necessary. A new table, choice or lookup would add unrelated semantics; a business rule, flow or plugin would duplicate native validation.

### D-02: Extend the existing Information form in place

Add exactly one editable, visible note control in General / Account information, without introducing another section or changing existing layout elements. Publish Account after the change. The DEV form identified during inspection is `b053a39a-041a-4356-acef-ddf00182762b`; target environments must be verified rather than assumed to share that identifier.

This serves the form-placement and compatibility requirements. Creating a form or modifying all Account forms would add scope and additional deployment dependencies.

### D-03: Validate native behavior and presentation separately

Use the official SDK for synthetic record saves and reads, and inspect both the published form definition and the designer/preview. The preview proves presentation, not persistence; the SDK proves persistence, not interactive app navigation. This limited validation is the user-approved acceptance surface.

Record a pre-change synthetic account only after explicit data-write authorization, so compatibility is checked against a record that really predates the column. In later targets, use a separately authorized predeployment fixture. Do not copy DEV records into packages.

No production business code is introduced and no code unit tests are required for these low-code components. Existing pipeline quality checks still apply. Automated SDK validation rejection can occur before the server request; report the observed layer and do not claim a server rejection without evidence.

### D-04: Keep the existing promotion process and human acceptance

Use unmanaged feature capture for BUILD and the established three-Core candidate process for PRE/PRO, preserving dependency order and the same managed package hashes. Humans perform BUILD composition and explicitly authorize workflow executions and target data writes; the agent makes no direct metadata changes outside DEV.

WF4's PRE OK marker is deployment evidence only. Require separate functional acceptance before the human authorizes WF5, even if that marker already exists. Likewise, WF5's production tag and PRO OK marker do not replace final functional verification.

Removal test: the column is necessary to test new schema delivery; the form change is necessary to test visible customization. All other proposed business components were removed.

| Component | Type | Logical name | Behaviour | Decision |
| --- | --- | --- | --- | --- |
| Account validation note | String column on existing Account | `poc_almvalidationnote` | Stores optional text up to 100 characters | D-01 |
| Information form note control | Editable main-form control | Existing Information form; bound to `poc_almvalidationnote` | Displays the note once in General / Account information | D-02 |

## Risks / Trade-offs

- Shared DEV or form edits by another person -> read the form immediately before writing, compare with the captured baseline and stop on conflicting changes.
- Managed base form -> verify its customizable property before modifying the DEV layer; never customize PRE/PRO to repair a delivery.
- Existing role availability does not prove caller privileges -> verify customization privileges before writes and record failures without elevating silently.
- No dedicated Account application -> use the agreed designer/SDK validation; do not claim end-user application navigation has been tested.
- Personal or regulated data in notes -> use synthetic notes only; do not log existing account contents or enable new data collection.
- Licensing for the selected accounts and form tooling was not verified -> the human confirms existing entitlements before execution; no premium integration is introduced.
- Native metadata propagation and service throttling -> read back accepted metadata after propagation, respect retry guidance and stop rather than leaving a partial success unreported.
- Three-Core dependencies or unavailable target form -> the human checks the composition and target baseline before export/import; do not add unrelated components or silently switch to another form.
- A deployment marker can precede functional acceptance -> hold the PRO authorization until the scenario evidence is reviewed.
- External reference review was not performed -> disclose this to the technical reviewer; do not describe unverified documentation claims as checked.

## Migration Plan

After functional and technical gates are approved at a reviewed commit, reverify DEV, publisher, privileges and solution-name availability. Create the branch-named unmanaged feature solution before metadata tasks. Capture the baseline and authorized pre-change fixture, add the column and form control, publish and read back the result.

Export the generated feature source using the solution standards before the PR. Use the existing workflow-specific capture/import conventions rather than changing them in this feature. Check delivery content and dependency completeness before each later stage.

The later human-approved sequence is capture/review, BUILD import, Core composition, managed candidate export, PRE deployment and acceptance, main promotion, PRO deployment and acceptance. Detailed scenario data, source locations and evidence are in docs/verification.md.

Rollback is not automatic. Stop promotion on any failed scenario, preserve evidence and prepare a corrective feature. A human owns recovery or environment restore decisions. Do not delete the column, table, solution or test records, change a populated column's type, or assume importing an older package safely undoes a change.

After every delivery task is complete, run the separate OpenSpec archive workflow: sync the durable capability, preserve the approval record and apply its required knowledge-library review. No ADR is introduced because this change adds no table or project-wide convention.
