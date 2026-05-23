import 'package:flutter_riverpod/flutter_riverpod.dart';

/// A simple state provider that manages an integer count.
final counterProvider = StateProvider<int>((ref) => 0);
