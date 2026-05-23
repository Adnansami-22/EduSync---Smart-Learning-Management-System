# MITK Flutter Project

This project is a production-ready boilerplate for Flutter, utilizing modern practices for state management, routing, and architecture.

## Getting Started

To run the application locally, first install the dependencies:

```bash
flutter pub get
```

You can run the app in development or production mode using flavors.

### Development Mode
```bash
flutter run -t lib/main_development.dart
```

### Production Mode
```bash
flutter run -t lib/main_production.dart
```

## Architecture
This project follows a feature-driven architecture:
- **`lib/core/`**: Shared services, themes, constants, API clients.
- **`lib/features/`**: App features (e.g., authentication, home, settings), each containing its own models, repositories, views, and providers.
- **`lib/shared/`**: Reusable UI components.

## State Management & Routing
- **State Management**: `flutter_riverpod`
- **Routing**: `go_router`
- **Environment Config**: `flutter_dotenv`
- **Linting**: `very_good_analysis`
