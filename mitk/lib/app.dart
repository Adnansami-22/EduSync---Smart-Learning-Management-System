import 'package:flutter/material.dart';
import 'package:mitk/core/router/app_router.dart';

/// The root application widget.
class App extends StatelessWidget {
  /// Creates the [App] widget.
  const App({super.key, this.isProduction = false});

  /// Whether the app is running in production mode.
  final bool isProduction;

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'MITK',
      debugShowCheckedModeBanner: !isProduction,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      routerConfig: appRouter,
    );
  }
}
