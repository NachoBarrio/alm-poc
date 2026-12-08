# Spec Delta

## Purpose

Provide an optional validation note on an account and expose it on an existing form, so a small observable feature can demonstrate delivery across the ALM environments.

## ADDED Requirements

### Requirement: Optional account validation note

Account SHALL expose an optional single-line text column with schema name `poc_AlmValidationNote`, logical name `poc_almvalidationnote`, display name "ALM validation note" and maximum length 100 characters.

#### Scenario: Save without a note

- **WHEN** an otherwise valid account is saved without a validation note
- **THEN** the account is saved successfully and the note remains empty

#### Scenario: Save and read a note

- **WHEN** an authorized user saves the note "ALM POC validation" on a synthetic account
- **THEN** reading that account returns the same note

### Requirement: Enforce the note length

The system SHALL accept a validation note of 100 characters and reject values exceeding 100 characters without changing the previously stored note.

#### Scenario: Maximum length

- **WHEN** an authorized user saves a synthetic note containing exactly 100 ASCII characters
- **THEN** reading the account returns all 100 characters unchanged

#### Scenario: Excessive length

- **GIVEN** a synthetic account has the note "ALM POC validation"
- **WHEN** an update attempts to replace it with 101 ASCII characters
- **THEN** the update fails and the previously stored note remains unchanged

### Requirement: Published form placement

The published Information main form for Account SHALL display one editable control for the validation note in General / Account information, labelled "ALM validation note", without requiring a value.

#### Scenario: Inspect the published form

- **WHEN** the published Information form is inspected and opened in the form designer/preview
- **THEN** the note control appears once in General / Account information with its label and no mandatory-value indicator

### Requirement: Preserve existing account behavior

Introducing the validation note SHALL preserve existing Account data and the existing controls, sections and tabs of the Information form. Existing account saves SHALL NOT require populating the new note.

#### Scenario: Existing account remains usable

- **GIVEN** a synthetic account exists before the column is introduced
- **WHEN** its existing name is updated without supplying the new note
- **THEN** the update succeeds, unrelated values remain unchanged and the note is empty

#### Scenario: Existing form controls remain

- **WHEN** the published form is compared with its pre-change structure
- **THEN** existing controls, sections and tabs remain and only the new note control is added

### Requirement: Preserve the feature through delivery

After accepted solution delivery to BUILD, PRE and PRO, the validation note SHALL retain its logical name, type, optionality, maximum length and form placement. Each target SHALL be verified against these requirements; successful import alone SHALL NOT constitute functional acceptance.

#### Scenario: Validate a delivered feature

- **WHEN** the feature is delivered to an ALM target environment
- **THEN** its metadata and published Information form match the requirements above
- **AND** separately authorized synthetic records verify note persistence, optionality and length without relying on records transported from DEV
