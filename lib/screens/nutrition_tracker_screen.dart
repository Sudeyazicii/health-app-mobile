import 'package:flutter/material.dart';
import '../core/theme.dart';
import '../core/glassmorphism.dart';

class NutritionTrackerScreen extends StatefulWidget {
  const NutritionTrackerScreen({Key? key}) : super(key: key);

  @override
  State<NutritionTrackerScreen> createState() => _NutritionTrackerScreenState();
}

class _NutritionTrackerScreenState extends State<NutritionTrackerScreen> {
  final _formKey = GlobalKey<FormState>();
  final _waterController = TextEditingController();
  final _exerciseController = TextEditingController();

  void _saveData() {
    if (_formKey.currentState!.validate()) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Veriler başarıyla kaydedildi!'), backgroundColor: AppTheme.vibrantOrange),
      );
      Navigator.pop(context);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
        backgroundColor: AppTheme.darkNavy,
        appBar: AppBar(title: const Text('Beslenme & Egzersiz')),
        body: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Günlük Tüketim', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
                const SizedBox(height: 16),
                GlassContainer(
                  child: Column(
                    children: [
                      TextFormField(
                        controller: _waterController,
                        keyboardType: TextInputType.number,
                        style: const TextStyle(color: Colors.white),
                        decoration: InputDecoration(
                          labelText: 'Su Tüketimi (Litre)',
                          labelStyle: TextStyle(color: Colors.white.withOpacity(0.5)),
                          prefixIcon: const Icon(Icons.water_drop_outlined, color: AppTheme.electricBlue),
                          enabledBorder: const UnderlineInputBorder(borderSide: BorderSide(color: Colors.white24)),
                          focusedBorder: const UnderlineInputBorder(borderSide: BorderSide(color: AppTheme.electricBlue)),
                        ),
                        validator: (value) {
                          if (value == null || value.isEmpty) return 'Lütfen bir miktar girin';
                          if (double.tryParse(value) == null) return 'Geçerli bir sayı girin';
                          return null;
                        },
                      ),
                      const SizedBox(height: 20),
                      TextFormField(
                        controller: _exerciseController,
                        keyboardType: TextInputType.number,
                        style: const TextStyle(color: Colors.white),
                        decoration: InputDecoration(
                          labelText: 'Egzersiz Süresi (Dakika)',
                          labelStyle: TextStyle(color: Colors.white.withOpacity(0.5)),
                          prefixIcon: const Icon(Icons.directions_run, color: AppTheme.vibrantOrange),
                          enabledBorder: const UnderlineInputBorder(borderSide: BorderSide(color: Colors.white24)),
                          focusedBorder: const UnderlineInputBorder(borderSide: BorderSide(color: AppTheme.electricBlue)),
                        ),
                        validator: (value) {
                          if (value == null || value.isEmpty) return 'Lütfen süreyi girin';
                          if (int.tryParse(value) == null) return 'Geçerli bir sayı girin';
                          return null;
                        },
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 32),
                Center(
                  child: Stack(
                    alignment: Alignment.center,
                    children: [
                      SizedBox(
                        width: 150,
                        height: 150,
                        child: CircularProgressIndicator(
                          value: 0.65,
                          strokeWidth: 12,
                          backgroundColor: Colors.white12,
                          color: AppTheme.electricBlue,
                        ),
                      ),
                      Column(
                        children: const [
                          Text('%65', style: TextStyle(color: Colors.white, fontSize: 24, fontWeight: FontWeight.bold)),
                          Text('Günlük Hedef', style: TextStyle(color: Colors.white54)),
                        ],
                      )
                    ],
                  ),
                ),
                const SizedBox(height: 48),
                SizedBox(
                  width: double.infinity,
                  height: 50,
                  child: ElevatedButton(
                    onPressed: _saveData,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppTheme.vibrantOrange,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                    ),
                    child: const Text('Kaydet', style: TextStyle(fontSize: 18, color: Colors.white)),
                  ),
                ),
              ],
            ),
          ),
        ));
  }
}
