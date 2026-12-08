# Design

## Context

See proposal.md for motivation and the account-alm-validation delta for the behavior contract.

Relevant read-only DEV inspection on 2026-12-08 confirmed:

- The configured environment is alm-dev. PAC, Dataverse CLI and Azure agree on its tenant; the official Python SDK can read its metadata.
- Account has 215 columns and no custom attributes. The proposed note is absent.
- DEV uses English as its base language (1033). Publisher `poc` exists with prefix `poc`; the feature solution does not exist.
- The active Information main form is customizable, although its base is managed. Its General tab contains Account information and the existing account controls.
- No Account workflows were returned. The bounded plugin-step inspection returned platform implementations, not an exhaustive audit of registered logic.
- System Administrator and System Customizer roles exist; caller customization privileges still require verification before writes.
- The three active applications found are administrative applications, not a dedicated Account business application.
- There are no published OpenSpec capabilities or accepted project ADRs.

The official Dataverse skills are the operational reference. External Microsoft Learn review was not completed because the search was declined. There is no topic-specific solutioning guide or form-development standard; the common principles and development standards apply.

## Goals / Non-Goals

**Goals:**

- Use native column constraints and one existing form rather than custom business code.
- Keep the schema additive and existing account saves compatible.
- Verify stored values and published presentation through separate, appropriate interfaces.
- Produce a reviewed development result whose acceptance does not depend on subsequent delivery configuration.

**Non-Goals:**

- Add a table, application, automation, plugin, integration or security role.
- Define delivery environments, pipelines, package composition or release rules.
- Assign components to containers in this design; branch-based placement follows the solution development standards.

## Decisions

### D-01: Extend Account with native text metadata

Use `poc_AlmValidationNote` (`poc_almvalidationnote`), a single-line String column, optional (`RequiredLevel=None`), text format and explicit maximum length 100. Use the base-language display name "ALM validation note". Do not enable field security or add auditing for this synthetic POC field.

Publish the native column change before validating stored values; publish the form change separately after adding its control.

This serves optionality, length and compatibility requirements. Account description is a general-purpose narrative field, not the dedicated validation note requested here; a native column on the existing table is the lowest sufficient customization rung. A new table, choice or lookup would add unrelated semantics. A business rule, flow or plugin would duplicate native validation.

### D-02: Extend the existing Information form in place

Add exactly one editable, visible note control in General / Account information, without introducing another section or changing existing layout elements. Resolve the existing form from fresh DEV metadata before editing and publish Account after the change.

This serves the form-placement and compatibility requirements. Creating a form or modifying all Account forms would change unrelated user surfaces.

### D-03: Validate native behavior and presentation separately

Use the official Dataverse SDK for authorized synthetic record saves and reads. Inspect the published form definition and its designer/preview for control placement, label and optionality. The preview proves presentation, not persistence; the SDK proves persistence, not interactive application navigation. This is the agreed acceptance surface.

Create a pre-change synthetic account only after explicit data-write authorization, so backward compatibility is checked against a record that really predates the column. Keep that fixture separate from note-update cases. Use synthetic values and record scenario outcomes without logging real Account contents.

No custom business code is introduced; code unit tests are not applicable under the development standards for these low-code components. Native constraint and functional checks are required. SDK validation can reject input before a server request; record the observed rejection layer and do not claim server-side validation was exercised without evidence.

### D-04: Capture the validated development result

After the behavior checks pass, export and unpack the DEV feature solution using the solution development standards. Inspect the generated source for the accepted column constraints, form control and necessary dependencies. This captures what was developed; it does not prescribe how another process delivers it.

Hand-writing solution metadata would bypass environment validation. Relying only on a successful export would fail to verify functional behavior.

Removal test: without the column the requested dedicated note is absent; without the form control it is not visible on Information. No other business component is necessary.

| Component | Type | Logical name | Behaviour | Decision |
| --- | --- | --- | --- | --- |
| Account validation note | String column on existing Account | `poc_almvalidationnote` | Stores optional text up to 100 characters | D-01 |
| Information form note control | Editable main-form control | Existing Information form; bound to `poc_almvalidationnote` | Displays the note once in General / Account information | D-02 |

## Risks / Trade-offs

- Shared DEV or concurrent form edits -> read the form immediately before writing, compare with the captured baseline and stop on conflicting changes.
- Managed base form -> verify its customizable property and modify only its DEV customization layer.
- Existing role availability does not prove caller privileges -> verify customization privileges before writes and record failures without elevating silently.
- No dedicated Account application -> use the agreed designer/SDK validation; do not claim end-user application navigation has been tested.
- Personal or regulated data in tests -> use synthetic notes only and do not log existing Account contents.
- Existing licensing entitlements were not verified -> the human confirms access to Account and form tooling before execution; no new integration is introduced.
- Native metadata propagation and service throttling -> read back accepted metadata after propagation, respect retry guidance and stop rather than leaving a partial success unreported.
- Missing solution dependencies -> inspect feature membership before export without adding all Account assets indiscriminately.
- External reference review was not performed -> disclose this to the technical reviewer; do not describe documentation claims as checked.

## Migration Plan

After functional and technical gates are approved at a reviewed commit, reverify DEV, publisher, privileges and solution-name availability. Create the branch-named unmanaged feature solution before the first tracked task as required by the harness. Capture the current metadata, form baseline and authorized pre-change fixture.

Add and publish the optional column, then verify its accepted metadata and stored-value behavior. Add the form control, publish again and verify form presentation. The new column requires no existing-data migration or backfill.

Export the generated development result following the solution standards after its checks pass. Functional cases and evidence requirements are in docs/verification.md.

On a failed check, stop, preserve the baseline and evidence, and report any partial customization. Obtain approval for corrective work. Do not delete metadata or test records, change a populated column's type, or restore an environment automatically.

The change is ready for the separate OpenSpec archive workflow after development, verification, source capture and required review are complete. Archive synchronizes the durable capability and performs the harness knowledge-library review; it does not wait for a deployment to another environment. No ADR is introduced because this change adds no table or project-wide convention.
