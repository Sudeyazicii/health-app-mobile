import 'package:flutter/material.dart';
import '../core/theme.dart';
import '../core/glassmorphism.dart';

class EducationSystem extends StatelessWidget {
  const EducationSystem({Key? key}) : super(key: key);

  final List<Map<String, dynamic>> modules = const [
    {'title': 'Multipl Myelom Nedir?', 'progress': 0.8, 'icon': Icons.info_outline},
    {'title': 'Kemoterapi Süreci', 'progress': 0.4, 'icon': Icons.healing_outlined},
    {'title': 'Beslenme Önerileri', 'progress': 0.1, 'icon': Icons.restaurant_menu_outlined},
    {'title': 'Psikolojik Destek', 'progress': 0.0, 'icon': Icons.psychology_outlined},
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.transparent, // Background handled by MainPage
      appBar: AppBar(title: const Text('Eğitimlerim')),
      body: ListView.builder(
        padding: const EdgeInsets.all(24.0),
        itemCount: modules.length,
        itemBuilder: (context, index) {
          final module = modules[index];
          return Padding(
            padding: const EdgeInsets.only(bottom: 16.0),
            child: GlassContainer(
              padding: const EdgeInsets.all(16.0),
              child: ListTile(
                leading: Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: AppTheme.vibrantOrange.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Icon(module['icon'], color: AppTheme.vibrantOrange),
                ),
                title: Text(module['title'], style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.white)),
                subtitle: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const SizedBox(height: 8),
                    LinearProgressIndicator(
                      value: module['progress'],
                      backgroundColor: Colors.white24,
                      color: AppTheme.electricBlue,
                      borderRadius: BorderRadius.circular(4),
                    ),
                    const SizedBox(height: 4),
                    Text('%${(module['progress'] * 100).toInt()} Tamamlandı', style: const TextStyle(color: Colors.white70, fontSize: 12)),
                  ],
                ),
                trailing: const Icon(Icons.chevron_right, color: Colors.white54),
                onTap: () {
                  // Navigate to content viewer
                },
              ),
            ),
          );
        },
      ),
    );
  }
}
