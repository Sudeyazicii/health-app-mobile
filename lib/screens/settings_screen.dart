import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../core/theme.dart';
import '../core/glassmorphism.dart';
import 'login_screen.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({Key? key}) : super(key: key);

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  double _fontSize = 16.0;
  bool _notificationsEnabled = true;

  void _showDeleteDialog() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: AppTheme.cosmicNavy,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        title: const Text('Verileri Sil', style: TextStyle(color: Colors.white)),
        content: const Text('Tüm sağlık verileriniz ve günlük kayıtlarınız kalıcı olarak silinecektir. Emin misiniz?', style: TextStyle(color: Colors.white70)),
        actions: [
          TextButton(
            child: const Text('İptal', style: TextStyle(color: Colors.white54)),
            onPressed: () => Navigator.pop(context),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(backgroundColor: Colors.redAccent),
            child: const Text('Evet, Sil', style: TextStyle(color: Colors.white)),
            onPressed: () {
              Navigator.pop(context);
              // Format data logic
            },
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final themeProvider = Provider.of<ThemeProvider>(context);
    
    return Scaffold(
      backgroundColor: AppTheme.darkNavy,
      appBar: AppBar(title: const Text('Ayarlar')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            GlassContainer(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Görünüm', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 16),
                  SwitchListTile(
                    title: const Text('Karanlık Tema', style: TextStyle(color: Colors.white)),
                    activeColor: AppTheme.vibrantOrange,
                    value: themeProvider.isDark,
                    onChanged: (val) => themeProvider.toggleTheme(),
                    contentPadding: EdgeInsets.zero,
                  ),
                  const SizedBox(height: 16),
                  const Text('Yazı Tipi Boyutu', style: TextStyle(color: Colors.white)),
                  Slider(
                    value: _fontSize,
                    min: 12,
                    max: 24,
                    divisions: 4,
                    activeColor: AppTheme.electricBlue,
                    onChanged: (val) => setState(() => _fontSize = val),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            GlassContainer(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Bildirimler', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 16),
                  SwitchListTile(
                    title: const Text('Hatırlatıcıları Aç', style: TextStyle(color: Colors.white)),
                    activeColor: AppTheme.vibrantOrange,
                    value: _notificationsEnabled,
                    onChanged: (val) => setState(() => _notificationsEnabled = val),
                    contentPadding: EdgeInsets.zero,
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            GlassContainer(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Hesap & Veri Yönetimi', style: TextStyle(color: Colors.redAccent, fontSize: 18, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 16),
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: const Icon(Icons.delete_forever, color: Colors.redAccent),
                    title: const Text('Tüm Verilerimi Sil', style: TextStyle(color: Colors.white)),
                    onTap: _showDeleteDialog,
                  ),
                  const SizedBox(height: 8),
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: const Icon(Icons.logout, color: Colors.white54),
                    title: const Text('Çıkış Yap', style: TextStyle(color: Colors.white54)),
                    onTap: () {
                      Navigator.pushAndRemoveUntil(
                        context, 
                        MaterialPageRoute(builder: (_) => const LoginScreen()), 
                        (route) => false
                      );
                    },
                  ),
                ],
              ),
            )
          ],
        ),
      ),
    );
  }
}
