
import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator, Linking } from 'react-native';

export default function FeedScreen({ loading, handleGenerateNews, thought, newsData }) {
  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      
      {/*  GENERATE LIVE FEED BUTTON */}
      <TouchableOpacity 
        style={[styles.btn, styles.generateBtn]} 
        onPress={handleGenerateNews} 
        disabled={loading}
      >
        {loading ? (
          <View style={styles.loaderRow}>
            <ActivityIndicator color="#fff" style={{ marginRight: 10 }} />
            <Text style={styles.btnText}>AI Engine Parsing Batches...</Text>
          </View>
        ) : (
          <Text style={styles.btnText}>🚀 Generate Live News Feed</Text>
        )}
      </TouchableOpacity>

      {/*  THOUGHT OF THE DAY BANNER */}
      <View style={styles.thoughtCard}>
        <Text style={styles.thoughtTitle}>💡 Thought of the Day</Text>
        <Text style={styles.thoughtText}>{thought}</Text>
      </View>

      {/* SECTION HEADING WITH CARD COUNTER */}
      <Text style={styles.sectionHeading}>🔥 Live AI Bulletins ({newsData.length})</Text>
      
      {/*  CARDS STREAM RENDER */}
      {newsData.length > 0 ? (
        newsData.map((item, index) => {
          // Dynamic colors based on stream origin points
          const sourceColor = item.source === "GitHub" ? "#10b981" : item.source === "arXiv" ? "#a855f7" : "#38bdf8";
          const badgeBackground = item.source === "GitHub" ? "rgba(16, 185, 129, 0.15)" : item.source === "arXiv" ? "rgba(168, 85, 247, 0.15)" : "rgba(56, 189, 248, 0.15)";

          return (
            <View key={index} style={styles.newsCard}>
              <View style={styles.badgeRow}>
                <View style={[styles.sourceBadge, { backgroundColor: badgeBackground }]}>
                  <Text style={[styles.sourceBadgeText, { color: sourceColor }]}>{item.source}</Text>
                </View>
                <Text style={styles.categoryBadge}>🏷️ {item.category}</Text>
                <Text style={styles.scoreText}>⭐ {item.score}/10</Text>
              </View>
              
              <Text style={styles.newsTitle}>{item.title}</Text>
              <Text style={styles.newsContent}>{item.content}</Text>
              
              <TouchableOpacity onPress={() => Linking.openURL(item.link)} style={styles.linkWrapper}>
                <Text style={styles.readMoreLink}>Read Original Article →</Text>
              </TouchableOpacity>
            </View>
          );
        })
      ) : (
        // Empty State Fallback Screen Layout
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>📬</Text>
          <Text style={styles.emptyTextTitle}>Dashboard Feed Empty</Text>
          <Text style={styles.emptyTextSub}>
            "Tap 'Generate Live News Feed' to unlock your AI tech bytes. Crafting your personalized insights takes just a few moments!"
          </Text>
        </View>
      )}
      
      {/* Bottom Padding space spacing */}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: { flex: 1, padding: 16, backgroundColor: '#0f172a' },
  
  // Button Modules
  btn: { padding: 15, borderRadius: 12, alignItems: 'center', marginVertical: 8, elevation: 2 },
  generateBtn: { backgroundColor: '#10b981' },
  btnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15, letterSpacing: 0.5 },
  loaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  
  // Thought Module Layouts
  thoughtCard: { backgroundColor: '#1e293b', padding: 16, borderRadius: 16, borderLeftWidth: 5, borderLeftColor: '#f59e0b', marginVertical: 12, borderWidth: 1, borderColor: '#334155' },
  thoughtTitle: { color: '#f59e0b', fontWeight: 'bold', fontSize: 13, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  thoughtText: { color: '#cbd5e1', fontSize: 14, fontStyle: 'italic', lineHeight: 20 },
  
  // Section Layouts
  sectionHeading: { color: '#f8fafc', fontSize: 18, fontWeight: 'bold', marginTop: 18, marginBottom: 8, letterSpacing: 0.3 },
  
  // News Card Modules Layout
  newsCard: { backgroundColor: '#1e293b', padding: 18, borderRadius: 16, marginVertical: 8, borderWidth: 1, borderColor: '#334155', elevation: 1 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sourceBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginRight: 8 },
  sourceBadgeText: { fontSize: 11, fontWeight: 'bold' },
  categoryBadge: { color: '#94a3b8', fontSize: 12, marginRight: 'auto', fontWeight: '600' },
  scoreText: { color: '#f59e0b', fontWeight: 'bold', fontSize: 13, backgroundColor: 'rgba(245, 158, 11, 0.1)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  newsTitle: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold', marginBottom: 8, lineHeight: 22 },
  newsContent: { color: '#cbd5e1', fontSize: 14, lineHeight: 22, marginBottom: 14 },
  linkWrapper: { alignSelf: 'flex-start' },
  readMoreLink: { color: '#38bdf8', fontWeight: 'bold', fontSize: 13, letterSpacing: 0.2 },
  
  // Empty State Fallback Modules
  emptyCard: { padding: 40, alignItems: 'center', marginTop: 40 },
  emptyEmoji: { fontSize: 50, marginBottom: 14 },
  emptyTextTitle: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  emptyTextSub: { color: '#64748b', textAlign: 'center', fontSize: 13, lineHeight: 20 }
});