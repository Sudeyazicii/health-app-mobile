import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import '../core/theme.dart';
import '../core/glassmorphism.dart';

class ForumScreen extends StatelessWidget {
  const ForumScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.transparent,
      appBar: AppBar(title: const Text('Bilgi Paylaşımı')),
      body: ListView.builder(
        padding: const EdgeInsets.all(24.0),
        itemCount: 5,
        itemBuilder: (context, index) {
          return const SocialFeedItem();
        },
      ),
      floatingActionButton: FloatingActionButton(
        backgroundColor: AppTheme.vibrantOrange,
        child: const Icon(Icons.add, color: Colors.white),
        onPressed: () {},
      ),
    );
  }
}

class SocialFeedItem extends StatefulWidget {
  const SocialFeedItem({Key? key}) : super(key: key);

  @override
  State<SocialFeedItem> createState() => _SocialFeedItemState();
}

class _SocialFeedItemState extends State<SocialFeedItem> {
  bool isLiked = false;
  int likes = 24;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 24.0),
      child: GlassContainer(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                const CircleAvatar(
                  backgroundColor: AppTheme.electricBlue,
                  radius: 20,
                  child: Icon(Icons.person, color: Colors.white, size: 20),
                ),
                const SizedBox(width: 12),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: const [
                    Text('Ahmet Yılmaz', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.white)),
                    Text('2 saat önce', style: TextStyle(color: Colors.white54, fontSize: 12)),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 16),
            const Text(
              'Bugün yürüyüş egzersizimi tamamladım. Kendimi çok daha enerjik hissediyorum! Herkese tavsiye ederim.',
              style: TextStyle(color: Colors.white, height: 1.5),
            ),
            const SizedBox(height: 16),
            Divider(color: Colors.white.withOpacity(0.1)),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  children: [
                    IconButton(
                      icon: Icon(
                        isLiked ? CupertinoIcons.heart_fill : CupertinoIcons.heart,
                        color: isLiked ? Colors.redAccent : Colors.white54,
                      ),
                      onPressed: () {
                        setState(() {
                          isLiked = !isLiked;
                          likes += isLiked ? 1 : -1;
                        });
                      },
                    ),
                    Text('$likes', style: const TextStyle(color: Colors.white54)),
                  ],
                ),
                Row(
                  children: [
                    IconButton(
                      icon: const Icon(CupertinoIcons.chat_bubble, color: Colors.white54),
                      onPressed: () {},
                    ),
                    const Text('5', style: TextStyle(color: Colors.white54)),
                  ],
                ),
                IconButton(
                  icon: const Icon(Icons.share_outlined, color: Colors.white54),
                  onPressed: () {},
                )
              ],
            )
          ],
        ),
      ),
    );
  }
}
