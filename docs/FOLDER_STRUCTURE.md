# Folder Structure Guide

This guide outlines the conventions for organizing folders and their accompanying documentation in our repository. It ensures consistency, discoverability, and clarity for all team members.

---

## 1. General Principle

- **Every** folder must contain a `README.md` (or similarly named Markdown file) at its root.
- The `README.md` should:

  - Describe the folder’s **purpose**.
  - Summarize its **contents**.
  - Point to any **subfolders** or **key files**.
  - Provide links to related documentation (if applicable).

---

## 2. Top-Level Folders

Top-level folders define broad categories in the repository. They:

- Use **plural**, **lower-kebab-case** names (e.g., `src/`, `tests/`, `data/`, `public/`).
- Contain a `README.md` that:

  - States the **role** of this area (e.g., "All source code", "Automated tests", "Static assets").
  - Lists the **mid-level folders** inside.
  - Links to repository-level docs (e.g., overall project README).

### Example

```text
src/
├─ README.md   # "Contains all application source code"
├─ services/
├─ models/
└─ utils/
```

---

## 3. Mid-Level Folders

Mid-level folders group related features or modules within a top-level category. They:

- Use **plural**, **lower-kebab-case** (e.g., `services/`, `controllers/`, `queries/`, `scripts/`).
- Contain a `README.md` that:

  - Defines the **purpose** of this grouping (e.g., "All database query definitions").
  - Describes how it relates to other parts of the system.
  - Lists any **project folders** or important files.

### Example

```text
services/
├─ README.md   # "Business logic and service-layer functions"
├─ user-auth/
└─ payment-processing/
```

---

## 4. Project Folders

Project folders represent individual features, components, or services. They:

- Use **singular**, **lower-kebab-case** names (e.g., `user-auth/`, `grocery-list/`).
- Contain a `README.md` that:

  - Provides an **overview** of the feature or component.
  - Lists **exports** (functions, classes, data structures) and their **interfaces**.
  - Describes **expected inputs/outputs** or configuration options.
  - Points to relevant **tests**, **schemas**, or **sample data**.

### Example

```text
grocery-list/
├─ README.md            # "Grocery list feature: exports addItem(), removeItem(), getList()"
├─ add-item.js          # module: exports addItem()
├─ remove-item.js       # module: exports removeItem()
└─ get-list.js          # module: exports getList()
```

---

## 5. README Naming and Placement

- **Top-Level**: `README.md` (uppercase) with repo overview.
- **All other folders**: also use `README.md` to document that folder specifically.
- Avoid special characters or variations (`ReadMe.md`, etc.).

---
