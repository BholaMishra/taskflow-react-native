# AI usage log — TaskFlow

> Keep this log truthful. This starter log records the AI-assisted work used to prepare this project. Add the actual timestamps and any additional tools you personally use before submission. Do not claim use of tools you did not use.

## Entry 1 — ChatGPT (OpenAI)
- **Date:** 24 December 2026
- **Prompt:** “Read this cross-platform task app assignment carefully. Implement it in React Native CLI with TypeScript (not Flutter), using the supplied React Native 0.81.5 / React 19.1.0 stack where practical. Provide Clean Architecture layers, MVVM, secure mock JWT storage, authenticated task API, offline cache, tests, CI, documentation, and an architecture diagram.”
- **Purpose:** Translate Flutter-oriented requirements into equivalent React Native implementation decisions.
- **Output produced:** Project structure, typed domain contracts/use cases, data sources/repositories, view-model hooks, navigation, UI screens, test examples, workflow and documentation plan.
- **Changes made:** Used AsyncStorage for the small offline task cache because SQLite/Hive were not in the supplied dependency list; used `react-native-keychain` for the token; adapted MVVM to React hooks + Context.
- **Verification:** Source structure and imports reviewed; run typecheck, lint, tests, Android and iOS builds locally before hand-in.

## Entry 2 — ChatGPT (OpenAI)
- **Date:** 24 December 2026
- **Prompt:** “Design a clean architecture diagram showing Presentation (screens/components, view models, navigation/theme), Domain (entities, use cases, repository contracts), and Data (repositories, Axios remote source, AsyncStorage local cache, Keychain auth). Export as a repository-ready SVG.”
- **Purpose:** Produce a scalable architecture visual for `docs/`.
- **Output produced:** `docs/architecture.svg`.
- **Changes made:** Kept the diagram editable SVG and aligned its labels to the actual source folders.
- **Verification:** Compared each diagram box with the repository tree.

## Entry 3 — GitHub Copilot (verification / completion entry)
- **Date:** Add the actual date if Copilot is used; otherwise remove this entry.
- **Prompt:** “Review this React Native TypeScript task app for missing imports, typing issues, accessibility labels, and test gaps. Suggest only changes supported by the current source.”
- **Purpose:** Optional second-tool review.
- **Output produced:** To be filled after the actual Copilot review.
- **Changes made:** Record the exact accepted/rejected suggestions here.
- **Verification:** Record commands run and outcomes; do not mark successful unless they pass.

## Entry 4 — Claude (verification / completion entry)
- **Date:** Add the actual date if Claude is used; otherwise remove this entry.
- **Prompt:** “Review the Clean Architecture boundaries and offline-first behavior. Check whether cached tasks remain available on network failure and identify edge cases.”
- **Purpose:** Optional independent architecture review.
- **Output produced:** To be filled after the actual Claude review.
- **Changes made:** Record concrete changes made from the review.
- **Verification:** Record actual tests/builds run.

## Submission integrity note
Only list AI tools actually used. The assignment asks for three distinct tools; if you use Copilot and Claude, replace the optional entries above with their real prompts, dates, outputs, modifications, and verification. ChatGPT entries alone do not satisfy the three-tool requirement.
