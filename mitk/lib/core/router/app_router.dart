import 'package:go_router/go_router.dart';
import 'package:mitk/features/counter/views/counter_page.dart';

/// The main router configuration for the application.
final appRouter = GoRouter(
  initialLocation: '/',
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => const CounterPage(),
    ),
  ],
);
