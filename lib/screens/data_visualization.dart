import 'package:flutter/material.dart';
import 'package:fl_chart/fl_chart.dart';
import '../core/theme.dart';
import '../core/glassmorphism.dart';

class DataVisualizationScreen extends StatelessWidget {
  const DataVisualizationScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.darkNavy,
      appBar: AppBar(title: const Text('Sonuçlarınız')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Ağrı ve Yorgunluk Takibi (Son 7 Gün)', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 24),
            GlassContainer(
              height: 300,
              child: LineChart(
                LineChartData(
                  gridData: FlGridData(show: true, drawVerticalLine: true, getDrawingHorizontalLine: (value) => FlLine(color: Colors.white12, strokeWidth: 1)),
                  titlesData: FlTitlesData(
                    show: true,
                    rightTitles: AxisTitles(sideTitles: SideTitles(showTitles: false)),
                    topTitles: AxisTitles(sideTitles: SideTitles(showTitles: false)),
                    bottomTitles: AxisTitles(
                      sideTitles: SideTitles(
                        showTitles: true,
                        reservedSize: 30,
                        getTitlesWidget: (value, meta) => Text('G${value.toInt()}', style: const TextStyle(color: Colors.white54, fontSize: 12)),
                      ),
                    ),
                    leftTitles: AxisTitles(
                      sideTitles: SideTitles(
                        showTitles: true,
                        getTitlesWidget: (value, meta) => Text(value.toInt().toString(), style: const TextStyle(color: Colors.white54, fontSize: 12)),
                        reservedSize: 42,
                      ),
                    ),
                  ),
                  borderData: FlBorderData(show: true, border: Border.all(color: Colors.white12)),
                  minX: 1,
                  maxX: 7,
                  minY: 0,
                  maxY: 10,
                  lineBarsData: [
                    LineChartBarData(
                      spots: const [FlSpot(1, 3), FlSpot(2, 4), FlSpot(3, 2), FlSpot(4, 5), FlSpot(5, 4), FlSpot(6, 6), FlSpot(7, 4)],
                      isCurved: true,
                      color: AppTheme.vibrantOrange,
                      barWidth: 4,
                      isStrokeCapRound: true,
                      dotData: FlDotData(show: false),
                      belowBarData: BarAreaData(show: true, color: AppTheme.vibrantOrange.withOpacity(0.2)),
                    ),
                    LineChartBarData(
                      spots: const [FlSpot(1, 5), FlSpot(2, 6), FlSpot(3, 5), FlSpot(4, 7), FlSpot(5, 5), FlSpot(6, 8), FlSpot(7, 6)],
                      isCurved: true,
                      color: AppTheme.electricBlue,
                      barWidth: 4,
                      isStrokeCapRound: true,
                      dotData: FlDotData(show: false),
                      belowBarData: BarAreaData(show: true, color: AppTheme.electricBlue.withOpacity(0.2)),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 20),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                _buildLegendItem(AppTheme.vibrantOrange, 'Ağrı'),
                const SizedBox(width: 24),
                _buildLegendItem(AppTheme.electricBlue, 'Yorgunluk'),
              ],
            ),
            const SizedBox(height: 32),
            GlassContainer(
              child: ListTile(
                leading: const Icon(Icons.auto_awesome, color: Colors.amber),
                title: const Text('Geri Bildirim', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                subtitle: const Text('Son günlerde ağrı seviyenizde hafif bir artış var. Lütfen dinlenmeye özen gösterin.', style: TextStyle(color: Colors.white70)),
              ),
            ),
            const SizedBox(height: 24),
            SizedBox(
              width: double.infinity,
              height: 50,
              child: ElevatedButton(
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.white12,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                ),
                onPressed: () => Navigator.pop(context),
                child: const Text('Geri Dön', style: TextStyle(fontSize: 16, color: Colors.white, fontWeight: FontWeight.bold)),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildLegendItem(Color color, String text) {
    return Row(
      children: [
        Container(width: 16, height: 16, decoration: BoxDecoration(color: color, shape: BoxShape.circle)),
        const SizedBox(width: 8),
        Text(text, style: const TextStyle(color: Colors.white)),
      ],
    );
  }
}
