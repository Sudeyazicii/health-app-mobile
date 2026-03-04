import 'package:flutter/material.dart';
import '../core/theme.dart';
import '../core/glassmorphism.dart';
import 'data_visualization.dart';

class HealthSurveyScreen extends StatefulWidget {
  const HealthSurveyScreen({Key? key}) : super(key: key);

  @override
  State<HealthSurveyScreen> createState() => _HealthSurveyScreenState();
}

class _HealthSurveyScreenState extends State<HealthSurveyScreen> {
  double _painLevel = 0;
  double _fatigueLevel = 0;
  bool _hasFever = false;
  bool _hasNausea = false;
  final TextEditingController _nutritionController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.darkNavy, // Own Scaffold background if pushed separately
      appBar: AppBar(title: const Text('Günlük Kayıt')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Ağrı Seviyeniz (0-10)', style: TextStyle(fontSize: 18, color: Colors.white, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            GlassContainer(
              child: Column(
                children: [
                  Slider(
                    value: _painLevel,
                    min: 0,
                    max: 10,
                    divisions: 10,
                    label: _painLevel.round().toString(),
                    onChanged: (val) => setState(() => _painLevel = val),
                  ),
                  Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: const [Text('Yok'), Text('Çok Şiddetli')])
                ],
              ),
            ),
            const SizedBox(height: 24),
            const Text('Yorgunluk Seviyeniz (0-10)', style: TextStyle(fontSize: 18, color: Colors.white, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            GlassContainer(
              child: Column(
                children: [
                  Slider(
                    value: _fatigueLevel,
                    min: 0,
                    max: 10,
                    divisions: 10,
                    label: _fatigueLevel.round().toString(),
                    activeColor: AppTheme.electricBlue,
                    onChanged: (val) => setState(() => _fatigueLevel = val),
                  ),
                  Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: const [Text('Enerjik'), Text('Tükenmiş')])
                ],
              ),
            ),
            const SizedBox(height: 24),
            const Text('Belirtiler', style: TextStyle(fontSize: 18, color: Colors.white, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            GlassContainer(
              child: Column(
                children: [
                  CheckboxListTile(
                    title: const Text('Ateş / Titreme', style: TextStyle(color: Colors.white)),
                    value: _hasFever,
                    activeColor: AppTheme.vibrantOrange,
                    onChanged: (val) => setState(() => _hasFever = val!),
                  ),
                  CheckboxListTile(
                    title: const Text('Mide Bulantısı', style: TextStyle(color: Colors.white)),
                    value: _hasNausea,
                    activeColor: AppTheme.vibrantOrange,
                    onChanged: (val) => setState(() => _hasNausea = val!),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            const Text('Beslenme & Egzersiz (Sebze/Porsiyon)', style: TextStyle(fontSize: 18, color: Colors.white, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            GlassContainer(
              child: TextFormField(
                controller: _nutritionController,
                keyboardType: TextInputType.number,
                style: const TextStyle(color: Colors.white),
                decoration: InputDecoration(
                  hintText: 'Örn: 3',
                  hintStyle: TextStyle(color: Colors.white.withOpacity(0.5)),
                  border: InputBorder.none,
                ),
              ),
            ),
            const SizedBox(height: 32),
            SizedBox(
              width: double.infinity,
              height: 50,
              child: ElevatedButton(
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppTheme.electricBlue,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                ),
                onPressed: () {
                  Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const DataVisualizationScreen()));
                },
                child: const Text('Kaydet ve Sonuçları Gör', style: TextStyle(fontSize: 16, color: AppTheme.darkNavy, fontWeight: FontWeight.bold)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
