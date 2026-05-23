import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:mitk/app.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await dotenv.load(fileName: '.env.production');

  // Global error handler for production
  PlatformDispatcher.instance.onError = (error, stack) {
    // TODO: Send to Crashlytics or Sentry here
    debugPrint('Production Error: $error\n$stack');
    return true;
  };

  runApp(
    const ProviderScope(
      child: App(isProduction: true),
    ),
  );
}
