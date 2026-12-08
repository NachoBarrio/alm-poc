# Development verification

## Scope and safety

This document defines development checks, not proof of execution. Track progress only in tasks.md and report observed scenario outcomes without credentials or real Account contents.

Resolve DEV and its tenant from `.power-platform/project.json` and verify the connection before operations. All metadata and synthetic data operations in this change take place in that configured development environment.

Use the official Dataverse skills, SDK/CLI and PAC with their documented authentication and attribution. MCP is optional. Read the environment's accepted metadata; never hand-write solution XML to create components.

Before implementation, verify both human gates against their reviewed commits as the harness requires. The feature solution is created after gate approval and before the first tracked development task.

## Functional cases

Obtain explicit permission to create and update synthetic records. Reserve `POC pre-change account` for V-06: create it before the column and do not populate its note during other cases. Use a separate `POC note test account` for V-01 through V-04, setting up each case independently. Never use existing real accounts.

| Case | Spec scenario | Input or inspection | Expected evidence |
| --- | --- | --- | --- |
| V-01 | Save without a note | Valid synthetic Account, note omitted | Save succeeds; reread returns no note value |
| V-02 | Save and read a note | `ALM POC validation` | Reread returns the exact note |
| V-03 | Maximum length | Exactly 100 ASCII `A` characters | Save and reread retain 100 characters |
| V-04 | Excessive length | Stored V-02 note; attempt 101 ASCII `A` characters | Failure is reported; reread still returns V-02 note; record the rejection layer |
| V-05 | Inspect the published form | Information main form, General / Account information | Published definition has one bound editable control; designer/preview shows the label and optional field |
| V-06 | Existing account remains usable | Authorized fixture created before the column; update its synthetic name only | Save succeeds; unrelated synthetic values remain; note remains empty |
| V-07 | Existing form controls remain | Compare pre-change and post-change layout structures | No removed or changed existing controls, tabs or sections; only one new control |

The designer/preview proves presentation, not application save/reopen behavior. SDK verification proves persistence, not application navigation. Record whether length rejection occurs in the SDK or on the server; do not report server validation unless a server request was exercised.

## Metadata and generated-source checks

- Read back schema name `poc_AlmValidationNote`, logical name `poc_almvalidationnote`, String/text format, `RequiredLevel=None`, maximum length 100 and the English display label.
- Confirm the published Information form contains one visible, editable control bound to the column in the specified section and preserves existing layout elements.
- Inspect the feature solution's column/form membership and necessary dependencies without adding unrelated Account assets.
- Export and unpack the validated result using the solution development standards. Check the generated source represents the accepted metadata and form and contains no synthetic record data.
- Remove only the specifically generated temporary ZIP; do not delete test records or metadata automatically.

## Evidence and completion

For each case report its identifier, setup, operation, expected result, actual result and any failure. For form checks retain the baseline comparison and preview observation; for column checks retain the actual accepted constraints. Identify the reviewed development source commit.

These low-code changes require functional and metadata checks, not artificial code unit tests. A successful publish or export is not sufficient without V-01 through V-07 passing.

Development completion consists of passing the functional checks, reviewing the generated result against the approved artifacts and standards, and capturing that result in version control. The separate OpenSpec archive follows the harness knowledge-library review. Subsequent deployment is outside this test plan and does not gate development acceptance.
