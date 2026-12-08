# Proposal

## Why

The ALM POC has delivery workflows but no feature has exercised the complete delivery cycle. A small Account extension will demonstrate specification, human review, DEV customization, source capture and promotion without adding business automation.

## What Changes

- Add an optional Account text column, `poc_AlmValidationNote`, labelled "ALM validation note", with a maximum length of 100 characters.
- Display the column once on the existing Information main form, in General / Account information.
- Verify blank and populated values using synthetic records and the official Dataverse SDK; verify the published form using the form designer/preview.
- Prepare the feature for the existing capture and promotion workflows, preserving the same column and form through BUILD, PRE and PRO.
- Track delivery evidence and OpenSpec closure without treating a successful import as functional acceptance.

No new table, application, flow, plugin, security role or integration is introduced. Existing Account requirements and data remain unchanged.

## Capabilities

### New Capabilities

- `account-alm-validation`: Optional validation notes on accounts, displayed on the Information form and preserved through solution delivery.

### Modified Capabilities

None. The project currently has no published OpenSpec capabilities.

## Impact

The change affects Account metadata and one existing customizable form in DEV. The branch is `feature/poc-columna-harness`; its unmanaged feature solution will be `feature_PocColumnaHarness`, using the existing `poc` publisher.

The existing GitHub Actions workflows remain unchanged. The feature needs branch-to-solution metadata for their current solution-name resolution. Later delivery uses the existing three-Core candidate process, not direct feature imports into PRE or PRO.

No production code is introduced, so code unit tests are not applicable to this feature; existing workflow build, lint and test checks still run. Synthetic record creation requires separate explicit authorization and records do not travel in solution packages.

This planning change does not execute tasks 11-17 of the agreed POC sequence. They remain human-approved delivery steps, with their completion evidence retained before the complete-cycle POC is declared successful.
