import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, LayoutAnimation, UIManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';
import { useUser } from '../UserContext';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FeedItem = ({ post }: any) => {
    const { name } = useUser();
    const [liked, setLiked] = useState(false);
    const [likes, setLikes] = useState(post.likes);
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [comments, setComments] = useState(post.comments);

    const toggleLike = () => {
        setLikes(liked ? likes - 1 : likes + 1);
        setLiked(!liked);
    };

    const toggleComments = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setShowComments(!showComments);
    };

    const handleAddComment = () => {
        if (commentText.trim().length === 0) return;
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setComments([...comments, { author: name || 'Kullanıcı', text: commentText, isUser: true }]);
        setCommentText('');
    };

    return (
        <GlassContainer style={styles.feedItem}>
            <View style={styles.feedHeader}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={20} color="white" />
                </View>
                <View>
                    <Text style={styles.authorName}>{post.author}</Text>
                    <Text style={styles.timestamp}>{post.time}</Text>
                </View>
            </View>

            <Text style={styles.postText}>{post.text}</Text>

            <View style={styles.divider} />

            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionBtn} onPress={toggleLike}>
                    <Ionicons name={liked ? 'heart' : 'heart-outline'} size={24} color={liked ? '#ef4444' : AppTheme.colors.white54} />
                    <Text style={styles.actionText}>{likes}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionBtn} onPress={toggleComments}>
                    <Ionicons name="chatbubble-outline" size={22} color={AppTheme.colors.white54} />
                    <Text style={styles.actionText}>{comments.length}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionBtn}>
                    <Ionicons name="share-social-outline" size={22} color={AppTheme.colors.white54} />
                </TouchableOpacity>
            </View>

            {showComments && (
                <View style={styles.commentsSection}>
                    <View style={styles.divider} />
                    {comments.map((c: any, i: number) => (
                        <View key={i} style={styles.commentItem}>
                            <View style={[styles.commentAvatar, c.isUser && { backgroundColor: AppTheme.colors.vibrantOrange }]}>
                                <Ionicons name="person" size={14} color="white" />
                            </View>
                            <View style={styles.commentBubble}>
                                <Text style={styles.commentAuthor}>{c.author}</Text>
                                <Text style={styles.commentText}>{c.text}</Text>
                            </View>
                        </View>
                    ))}

                    <View style={styles.commentInputRow}>
                        <TextInput
                            style={styles.commentInput}
                            placeholder="Yorum yaz..."
                            placeholderTextColor={AppTheme.colors.white54}
                            value={commentText}
                            onChangeText={setCommentText}
                        />
                        <TouchableOpacity style={styles.sendBtn} onPress={handleAddComment}>
                            <Ionicons name="send" size={20} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </GlassContainer>
    );
};

export const ForumScreen = () => {
    const { name } = useUser();

    const [posts, setPosts] = useState([
        {
            author: 'Ahmet Yılmaz', time: '2 saat önce', likes: 24,
            text: 'Bugün yürüyüş egzersizimi tamamladım. Kendimi çok daha enerjik hissediyorum! Herkese tavsiye ederim.',
            comments: [{ author: 'Fatma K.', text: 'Harika görünüyorsun, tebrikler!' }]
        },
        {
            author: 'Dr. Ayşe Demir', time: '5 saat önce', likes: 89,
            text: 'Tedavi sürecinde sıvı alımı çok kritiktir. Özellikle sabahları güne su ile başlamayı unutmayın.',
            comments: [{ author: 'Mehmet Ali', text: 'Teşekkürler hocam.' }, { author: 'Ayşe T.', text: 'Ben de limonlu suyu deniyorum.' }]
        }
    ]);

    const [isPosting, setIsPosting] = useState(false);
    const [newPostText, setNewPostText] = useState('');

    const handleAddPost = () => {
        if (newPostText.trim().length === 0) return;
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setPosts([{
            author: name || 'Kullanıcı',
            time: 'Şimdi',
            likes: 0,
            text: newPostText,
            comments: []
        }, ...posts]);
        setNewPostText('');
        setIsPosting(false);
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.headerTitle}>Bilgi Paylaşımı</Text>

                {isPosting && (
                    <GlassContainer style={styles.newPostCard}>
                        <TextInput
                            style={styles.newPostInput}
                            multiline
                            placeholder="Aklınızdan ne geçiyor, nasıl hissediyorsunuz?"
                            placeholderTextColor={AppTheme.colors.white54}
                            value={newPostText}
                            onChangeText={setNewPostText}
                            autoFocus
                        />
                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 }}>
                            <TouchableOpacity onPress={() => setIsPosting(false)} style={styles.cancelPostBtn}>
                                <Text style={styles.cancelPostBtnText}>İptal</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={handleAddPost} style={styles.submitPostBtn}>
                                <Text style={styles.submitPostBtnText}>Paylaş</Text>
                            </TouchableOpacity>
                        </View>
                    </GlassContainer>
                )}

                {posts.map((p, i) => <FeedItem key={i} post={p} />)}
            </ScrollView>

            {!isPosting && (
                <TouchableOpacity style={styles.fab} onPress={() => { LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut); setIsPosting(true); }}>
                    <Ionicons name="add" size={32} color="white" />
                </TouchableOpacity>
            )}
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'transparent' },
    content: { padding: 24, paddingTop: 60, paddingBottom: 100 },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 24 },

    newPostCard: { padding: 16, marginBottom: 24, borderWidth: 1, borderColor: AppTheme.colors.vibrantOrange },
    newPostInput: { height: 80, color: 'white', fontSize: 16, textAlignVertical: 'top' },
    cancelPostBtn: { padding: 10, marginRight: 8 },
    cancelPostBtnText: { color: AppTheme.colors.white70, fontWeight: 'bold' },
    submitPostBtn: { backgroundColor: AppTheme.colors.vibrantOrange, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20 },
    submitPostBtnText: { color: 'white', fontWeight: 'bold' },

    feedItem: { padding: 20, marginBottom: 20 },
    feedHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: AppTheme.colors.electricBlue, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
    authorName: { color: 'white', fontWeight: 'bold', fontSize: 16 },
    timestamp: { color: AppTheme.colors.white54, fontSize: 12 },
    postText: { color: 'white', lineHeight: 22, fontSize: 15 },
    divider: { height: 1, backgroundColor: AppTheme.colors.white24, marginVertical: 16 },
    actions: { flexDirection: 'row', justifyContent: 'space-between' },
    actionBtn: { flexDirection: 'row', alignItems: 'center' },
    actionText: { color: AppTheme.colors.white54, marginLeft: 8, fontSize: 14 },
    fab: {
        position: 'absolute',
        bottom: 100,
        right: 24,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: AppTheme.colors.vibrantOrange,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: AppTheme.colors.vibrantOrange,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 10
    },
    commentsSection: { marginTop: 8 },
    commentItem: { flexDirection: 'row', marginBottom: 12 },
    commentAvatar: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#64748b', justifyContent: 'center', alignItems: 'center', marginRight: 10, marginTop: 4 },
    commentBubble: { flex: 1, backgroundColor: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 12 },
    commentAuthor: { color: AppTheme.colors.electricBlue, fontWeight: 'bold', fontSize: 13, marginBottom: 4 },
    commentText: { color: 'white', fontSize: 14 },
    commentInputRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
    commentInput: { flex: 1, height: 44, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 22, paddingHorizontal: 16, color: 'white', marginRight: 8, borderWidth: 1, borderColor: AppTheme.colors.white24 },
    sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: AppTheme.colors.electricBlue, justifyContent: 'center', alignItems: 'center' }
});
