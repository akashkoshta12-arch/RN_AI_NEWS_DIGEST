
import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

export default function ArchiveScreen({ archiveDates, handleSelectArchiveDate }) {
  // Aaj ki date nikalne ke liye standard format
const todayStr = new Date().toLocaleDateString('en-CA'); // CA format automatic YYYY-MM-DD local timezone mein deta hai
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>📅 Saved History Logs</Text>
      
      {archiveDates && archiveDates.length > 0 ? (
        archiveDates.map((date, idx) => {
          const isToday = (date === todayStr);
          return (
            <TouchableOpacity 
              key={idx} 
              style={[styles.archiveItem, isToday && styles.todayArchiveItem]}
              onPress={() => handleSelectArchiveDate(date)}
            >
              <View style={styles.dateRow}>
                <Text style={styles.archiveDateText}>{date}</Text>
                {isToday && (
                  <View style={styles.todayBadge}>
                    <Text style={styles.todayText}>TODAY ✨</Text>
                  </View>
                )}
              </View>
              <Text style={styles.archiveViewLink}>View Feed →</Text>
            </TouchableOpacity>
          );
        })
      ) : (
        // Agar database khali hai toh yeh dikhega
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No history blocks logged yet.</Text>
          <Text style={styles.emptySubtext}>Once you generate a feed, it will look beautiful here!</Text>
        </View>
      )}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 16 },
  heading: { color: '#f8fafc', fontSize: 18, fontWeight: 'bold', marginBottom: 16, letterSpacing: 0.3 },
  archiveItem: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#1e293b', padding: 16, borderRadius: 12, marginVertical: 6, borderWidth: 1, borderColor: '#334155', alignItems: 'center', elevation: 1 },
  todayArchiveItem: { borderColor: '#10b981', borderWidth: 1.5, backgroundColor: 'rgba(16, 185, 129, 0.05)' },
  dateRow: { flexDirection: 'row', alignItems: 'center' },
  archiveDateText: { color: '#cbd5e1', fontWeight: '600', fontSize: 15 },
  todayBadge: { backgroundColor: '#10b981', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginLeft: 10 },
  todayText: { color: '#ffffff', fontSize: 10, fontWeight: 'bold', letterSpacing: 0.5 },
  archiveViewLink: { color: '#38bdf8', fontWeight: 'bold', fontSize: 13 },
  emptyContainer: { alignItems: 'center', marginTop: 40, padding: 20 },
  emptyText: { color: '#94a3b8', fontSize: 15, fontWeight: '600', marginBottom: 6 },
  emptySubtext: { color: '#64748b', fontSize: 13, textAlign: 'center', lineHeight: 18 }
});