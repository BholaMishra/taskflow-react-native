# Architecture

Tapza Care is a React Native CLI app organized around screen, service, data, theme and localization boundaries.

- `screens/` contains presentation and navigation-level orchestration.
- `services/` contains repository-facing API operations. Mock mode reads bundled JSON and persists mutable state in AsyncStorage.
- `data/` contains deterministic demo configuration, doctor and prescription fixtures.
- `theme/` owns semantic palette, spacing/radius tokens and system-aware theme state.
- `i18n/` owns English, Hindi and Telugu translation resources.
- `types/` contains shared domain types.

The UI does not import fixture JSON. All data flows through service functions. The current demo app is configured to use mock services. `apiClient.ts` provides the Axios client foundation for a real backend; production endpoint contracts and auth are intentionally not fabricated.
