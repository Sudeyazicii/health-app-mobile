import 'package:flutter/material.dart';
import '../core/theme.dart';
import '../core/glassmorphism.dart';
import 'health_survey.dart';

class HomeDashboard extends StatelessWidget {
  const HomeDashboard({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.all(24.0),
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Merhaba,', style: Theme.of(context).textTheme.bodyLarge),
                  Text('Kullanıcı', style: Theme.of(context).textTheme.displayLarge?.copyWith(fontSize: 28)),
                ],
              ),
              const CircleAvatar(
                radius: 24,
                backgroundColor: AppTheme.electricBlue,
                child: Icon(Icons.person, color: Colors.white),
              )
            ],
          ),
          const SizedBox(height: 32),
          GridView.count(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            crossAxisCount: 2,
            crossAxisSpacing: 16,
            mainAxisSpacing: 16,
            children: [
              _buildFeatureCard(
                context, 
                title: 'Günlüğüm', 
                icon: Icons.book_outlined,
                color: AppTheme.vibrantOrange,
                onTap: () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => const HealthSurveyScreen()));
                }
              ),
              _buildFeatureCard(
                context, 
                title: 'Eğitimlerim', 
                icon: Icons.school_outlined,
                color: AppTheme.electricBlue,
                onTap: () {
                  // Switch to education tab or push screen
                }
              ),
              _buildFeatureCard(
                 context, 
                title: 'Öneriler', 
                icon: Icons.lightbulb_outline,
                color: Colors.greenAccent,
                onTap: () {}
              ),
              _buildFeatureCard(
                 context, 
                title: 'Beslenme', 
                icon: Icons.restaurant_menu_outlined,
                color: Colors.deepPurpleAccent,
                onTap: () {}
              ),
            ],
          ),
          const SizedBox(height: 32),
          Text('Bugünün Özeti', style: Theme.of(context).textTheme.titleLarge),
          const SizedBox(height: 16),
          const GlassContainer(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Ağrı Seviyesi: 4/10', style: TextStyle(color: Colors.white, fontSize: 16)),
                SizedBox(height: 8),
                LinearProgressIndicator(value: 0.4, color: AppTheme.vibrantOrange, backgroundColor: Colors.white24),
                SizedBox(height: 16),
                Text('Harika gidiyorsunuz, sıvı tüketimini unutmayın!', style: TextStyle(color: Colors.white70)),
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildFeatureCard(BuildContext context, {required String title, required IconData icon, required Color color, required VoidCallback onTap}) {
    return GestureDetector(
      onTap: onTap,
      child: GlassContainer(
        padding: const EdgeInsets.all(16),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, size: 48, color: color),
            const SizedBox(height: 16),
            Text(title, style: Theme.of(context).textTheme.bodyLarge?.copyWith(fontWeight: FontWeight.bold)),
          ],
        ),
      ),
    );
  }
}
