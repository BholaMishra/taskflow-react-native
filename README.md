# TaskFlow — React Native To‑Do Prototype

A React Native CLI + TypeScript implementation of the task-tracking assignment. It uses Clean Architecture (Presentation, Domain, Data), MVVM-style screen view-model hooks, Keychain-backed mock JWT storage, Axios, AsyncStorage offline cache, NetInfo, React Navigation, and light/dark themes.

## Environment

- Node.js 20.19.6 (your current Node version is supported)
- npm 11.x (your current npm version is supported)
- Android Studio with Android SDK 36, Android SDK Platform-Tools, and an Android emulator or USB-debugging device
- JDK 17

## Windows: run the app

The ZIP includes the Android native project. Extract it, open a terminal in the `TaskFlow` folder, then run:

```powershell
npm install
npm run android
```

The first Android build downloads Gradle 8.14.3 automatically through `android/gradlew.bat`; internet access is required for dependency downloads. Start an emulator before `npm run android`, or connect an Android phone with USB debugging enabled. If Metro is not started automatically, run `npm start` in a second terminal.

## Useful commands

```powershell
npm start
npm run typecheck
npm run lint
npm test -- --coverage
npm run android
```

## Demo login and API behavior

The mock login accepts any non-empty username and password and stores a fixed demo JWT using `react-native-keychain`. The tasks request targets `https://jsonplaceholder.typicode.com/todos` and attaches `Authorization: Bearer <token>`. JSONPlaceholder is a public demo API and does not validate the JWT; the header behavior is demonstrated, not real server-side authentication. Tasks are cached in AsyncStorage and shown when the device is offline after a successful fetch. The mock JWT must never be treated as a production credential.

## Architecture

```text
Presentation (Screens / Components / Navigation / ViewModels / Theme)
                         ↓
Domain (Entities / Repository Contracts / Use Cases)
                         ↑
Data (Repository Implementations / Axios API / AsyncStorage / Keychain)
```

See [`docs/architecture.svg`](docs/architecture.svg).

## Tests and coverage

Run `npm test -- --coverage`. The Jest configuration enforces coverage thresholds for the configured domain/data scope. A green threshold is not claimed until the command has been run in the installed environment.

## CI

The workflow in `.github/workflows/ci.yml` runs typecheck, lint, tests, and platform build jobs. Android CI runs on GitHub's Linux runner. iOS simulator builds require a macOS runner; inspect the workflow status in the Actions tab after pushing the repository.

## iOS

iOS builds require macOS + Xcode + CocoaPods. The `ios/` directory contains the Podfile and AppDelegate entry point; the Windows instructions above are for Android. See [`ios/README.md`](ios/README.md) for the iOS setup note.

## AI usage

See [`ai_log.md`](ai_log.md). Keep the log truthful: record only tools you actually used, preserve the prompts, and document the changes and verification you personally performed. Do not claim use of Claude/Copilot unless you actually used them.
