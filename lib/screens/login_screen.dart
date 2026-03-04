import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import '../core/theme.dart';
import '../core/glassmorphism.dart';
import 'main_page.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({Key? key}) : super(key: key);

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();

  void _login() {
    if (_formKey.currentState!.validate()) {
      Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const MainPage()));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [AppTheme.darkNavy, AppTheme.cosmicNavy, AppTheme.darkNavy],
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
          ),
        ),
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.symmetric(horizontal: 24.0),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                // Logo or Icon
                Hero(
                  tag: 'app_logo',
                  child: Container(
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      boxShadow: [
                        BoxShadow(color: AppTheme.vibrantOrange.withOpacity(0.5), blurRadius: 30, spreadRadius: 5),
                      ],
                    ),
                    child: const Icon(CupertinoIcons.heart_circle_fill, size: 100, color: AppTheme.vibrantOrange),
                  ),
                ),
                const SizedBox(height: 48),
                Text('Health Tracker', style: Theme.of(context).textTheme.displayLarge),
                const SizedBox(height: 8),
                Text('Lütfen giriş yapın', style: Theme.of(context).textTheme.bodyMedium),
                const SizedBox(height: 32),
                
                GlassContainer(
                  child: Form(
                    key: _formKey,
                    child: Column(
                      children: [
                        TextFormField(
                          controller: _emailController,
                          style: const TextStyle(color: AppTheme.frostedWhite),
                          decoration: InputDecoration(
                            labelText: 'E-posta',
                            labelStyle: TextStyle(color: AppTheme.frostedWhite.withOpacity(0.5)),
                            prefixIcon: const Icon(Icons.email_outlined, color: AppTheme.electricBlue),
                            enabledBorder: const UnderlineInputBorder(borderSide: BorderSide(color: Colors.white24)),
                            focusedBorder: const UnderlineInputBorder(borderSide: BorderSide(color: AppTheme.electricBlue)),
                          ),
                          validator: (value) => value!.isEmpty ? 'Gerekli alan' : null,
                        ),
                        const SizedBox(height: 20),
                        TextFormField(
                          controller: _passwordController,
                          obscureText: true,
                          style: const TextStyle(color: AppTheme.frostedWhite),
                          decoration: InputDecoration(
                            labelText: 'Şifre',
                            labelStyle: TextStyle(color: AppTheme.frostedWhite.withOpacity(0.5)),
                            prefixIcon: const Icon(Icons.lock_outline, color: AppTheme.electricBlue),
                            enabledBorder: const UnderlineInputBorder(borderSide: BorderSide(color: Colors.white24)),
                            focusedBorder: const UnderlineInputBorder(borderSide: BorderSide(color: AppTheme.electricBlue)),
                          ),
                          validator: (value) => value!.isEmpty ? 'Gerekli alan' : null,
                        ),
                        const SizedBox(height: 32),
                        SizedBox(
                          width: double.infinity,
                          height: 50,
                          child: ElevatedButton(
                            onPressed: _login,
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppTheme.vibrantOrange,
                              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                            ),
                            child: Text('Giriş Yap', style: Theme.of(context).textTheme.titleLarge?.copyWith(fontSize: 18)),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
