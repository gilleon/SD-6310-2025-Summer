# Naming Conventions

Overview:

1. All folders: lower‑kebab, plural at top/mid, singular for feature/project.
2. All files: lower‑kebab, verb‑first for actions, tests mirror their modules.
3. SQL: lower‑kebab, use folder context, keep names short.
4. Code exports: camelCase / PascalCase as appropriate.

## Folders:

- Top Level:
  - Plural
  - lower-kebab-case
  - ex: public-folder /
- Mid Level:
  - Plural
  - lower-kebab-case
  - ex: public-folder / vector-images
- Project
  - Singular
  - lower-kebab-case
  - ex: public-folder / vector-images / grocery-list /
- **Reserved**
  - Underscores reserved for admin items.
  - "\_\_double-underscore\_\_"

## Files:

- General:
  - Singular
  - lower-kebab-case
  - verb first if it exports an action
    - ex: run-scripts.js vs ride-class.js
- Test:
  - reflect module + ".test.js"
    - ride-class.test.js
- Photo:
  - lower-kebab-case
  - ex: item-default.svg
- Data:
  - SQL:
    - ex: _horse-show_ /
      - _queries_ /
        - read-only operations
        - ${queries for...} + .sql
        - ex: arabian-appaloosa.sql
      - _seed-data_ /
        - Plural
        - lower-kebab-case.sql
        - ex: horse-breeds.sql
      - _tables_ /
        - ${reflect _seed-data_} + .sql
        - ex: horse-breeds.sql
  - Objects and Arrays:
    - Plural
    - lower-kebab-case.js
    - ex: class-competitors.js
      - export const classCompetitors = {
      - // camelCase function names
        - "English Pleasure": ["Jane", ... ],
        - "Hunt Seat": ["John", ... ],
        - "Western Pleasure": ["Joan", ... ],
      - },
- Markdown Docs:
  - All markdown docs should be UPPER_SNAKE

## Variables & Functions:

- Constants
  - UPPER_SNAKE_CASE
  - ex: const MAX_RETRIES = 3;
- Variables:
  - camelCase
  - ex: let retryCount = 0;
- Functions / Methods:
  - camelCase
  - ex: function fetchUserData() { … }
- Components / Classes:
  - Pascal Case
  - ex: class UserService { … }
- Private Helpers:
  - \_camelCase
  - \_triesRemaining() { … }

## Example:

| Example:                  | Rule:                                    |
| :------------------------ | :--------------------------------------- |
| Repository /              | ← SD-6310-2025-SUMMER                    |
| ├─ examples /             | ← Top‑Level (plural, lower-kebab)        |
| │ ├─ README.md            | ← docs for this section (UPPER_SNAKE.md) |
| │ ├─ tdd/                 | ← Mid‑Level (plural, lower-kebab)        |
| │..│ └─ fizz-buzz.js      | ← module (singular, lower-kebab)         |
| │ ├─ tests/               |                                          |
| │..│ └─ fizz-buzz.test.js | ← test file (reflect module + .test.js)  |
| \|                        |                                          |
| \|                        |                                          |
| \|....                    | and so on.                               |
