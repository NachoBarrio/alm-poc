# Proposal

## Why

Account users need a dedicated, optional validation note visible on the existing Information form. This small enhancement provides independently verifiable Power Platform behavior without changing existing account data or save requirements.

## What Changes

- Add an optional Account text column, `poc_AlmValidationNote`, labelled "ALM validation note", with a maximum length of 100 characters.
- Display the column once on the existing Information main form, in General / Account information.
- Preserve existing account saves, data and form controls.
- Verify optionality, persistence, the 100-character boundary and published form placement using explicitly authorized synthetic records.

No new table, application, flow, plugin, security role or integration is introduced. Existing Account requirements and data remain unchanged.

## Capabilities

### New Capabilities

- `account-alm-validation`: Optional validation notes on accounts, displayed on the existing Information form without changing existing account behavior.

### Modified Capabilities

None. The project currently has no published OpenSpec capabilities.

## Impact

The change affects Account metadata and one existing customizable main form in the configured DEV environment. Components use the existing publisher and the branch-named feature solution required by the development standards.

No custom business code is introduced. Verification consists of native metadata checks, synthetic record operations and published form inspection; code unit tests are not applicable to these low-code components.

The development result includes the generated solution source captured according to the repository's solution standards. Subsequent delivery configuration is outside this change and is not a condition for functional acceptance or OpenSpec closure.
