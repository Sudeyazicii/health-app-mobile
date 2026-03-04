import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  static const Color darkNavy = Color(0xFF0D1117);
  static const Color cosmicNavy = Color(0xFF111827);
  static const Color vibrantOrange = Color(0xFFFF6B00);
  static const Color electricBlue = Color(0xFF00E5FF);
  static const Color frostedWhite = Color(0xFFECEFF4);
  
  static ThemeData get darkTheme {
    return ThemeData(
      brightness: Brightness.dark,
      scaffoldBackgroundColor: darkNavy,
      primaryColor: vibrantOrange,
      colorScheme: const ColorScheme.dark(
        primary: vibrantOrange,
        secondary: electricBlue,
        surface: cosmicNavy,
        background: darkNavy,
        onSurface: frostedWhite,
      ),
      textTheme: GoogleFonts.interTextTheme(ThemeData.dark().textTheme).copyWith(
        displayLarge: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.bold, color: frostedWhite),
        titleLarge: GoogleFonts.inter(fontSize: 24, fontWeight: FontWeight.w600, color: frostedWhite),
        bodyLarge: GoogleFonts.inter(fontSize: 16, color: frostedWhite.withOpacity(0.9)),
        bodyMedium: GoogleFonts.inter(fontSize: 14, color: frostedWhite.withOpacity(0.7)),
      ),
      sliderTheme: SliderThemeData(
        activeTrackColor: vibrantOrange,
        inactiveTrackColor: Colors.white24,
        thumbColor: electricBlue,
        overlayColor: electricBlue.withOpacity(0.2),
      ),
      appBarTheme: AppBarTheme(
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: true,
        titleTextStyle: GoogleFonts.inter(fontSize: 20, fontWeight: FontWeight.w600, color: frostedWhite),
      ),
      bottomNavigationBarTheme: BottomNavigationBarThemeData(
        backgroundColor: cosmicNavy.withOpacity(0.8),
        selectedItemColor: vibrantOrange,
        unselectedItemColor: frostedWhite.withOpacity(0.5),
        elevation: 0,
        type: BottomNavigationBarType.fixed,
      ),
    );
  }
}

class ThemeProvider with ChangeNotifier {
  bool _isDark = true;

  bool get isDark => _isDark;

  ThemeData get theme => _isDark ? AppTheme.darkTheme : ThemeData.light(); // Placeholder for light theme if needed

  void toggleTheme() {
    _isDark = !_isDark;
    notifyListeners();
  }
}
