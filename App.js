// App.js
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, StatusBar, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Components & Screens
import formatNewsForEmail from './src/components/formatNewsForEmail';
import { fetchAndProcessNews } from './src/utils/newsEngine';
import { init_db, get_archive_dates, get_news_by_date } from './src/database/dbHelper';

import FeedScreen from './src/screens/FeedScreen';
import ArchiveScreen from './src/screens/ArchiveScreen';
import MailScreen from './src/screens/MailScreen';
import SplashScreen from './src/screens/SplashScreen';
import { getLocalDateString } from './src/database/dbHelper'; // 🌟 FIX: Accurate local date function import


export default function App() {
  const [isShowSplash, setIsShowSplash] = useState(true);
  const [currentTab, setCurrentTab] = useState("Fresh Feed"); // 🌟 Custom Tab State

  const [loading, setLoading] = useState(false);
  const [thought, setThought] = useState("Innovation distinguishes between a leader and a follower.");
  const [newsData, setNewsData] = useState([]);
  const [archiveDates, setArchiveDates] = useState([]);
  const [emails, setEmails] = useState("");


  useEffect(() => {
    const initializeApp = async () => {
      await init_db();
      await get_archive_dates((dates) => setArchiveDates(dates));
      setTimeout(() => { setIsShowSplash(false); }, 2500); // 2.5 Sec Splash
    };
    initializeApp();
  }, []);


  const handleGenerateNews = async () => {
    setLoading(true);
    try {
      await fetchAndProcessNews(setThought, setNewsData, setArchiveDates);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectArchiveDate = async (date) => {
    await get_news_by_date(date, (archivedData) => {
      setNewsData(archivedData);
      setCurrentTab("Fresh Feed"); // Redirect automatically
    });
  };

  const handleSendNewsletter = () => {
    if (!emails.trim()) return;

    const subject = "🧠 AI Daily Tech Digest";
    const emailBodyContent = formatNewsForEmail(newsData, thought);

    // Standard mailto query with safe encoding
    const mailtoUrl = `mailto:${emails}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBodyContent)}`;

    Linking.openURL(mailtoUrl).catch((err) => {
      console.error("Mailing engine failed:", err);
      alert("Could not open default mail app.");
    });
  };

  // 🎭 1. SPLASH SCREEN VIEW
  if (isShowSplash) {
    return (
      <SplashScreen />
    );
  }

  // 📱 2. APP DASHBOARD WITH TOP BAR TABS
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>🧠 AI News Dashboard</Text>
        <Text style={styles.headerDate}>{getLocalDateString()}</Text>
      </View>

      {/* 🛠️ NAVIGATION TAB BAR */}
      <View style={styles.tabBar}>
        {["Fresh Feed", "Archive", "Send Digest"].map((tabName) => {
          const isActive = currentTab === tabName;
          return (
            <TouchableOpacity
              key={tabName}
              style={[styles.tabButton, isActive && styles.activeTabButton]}
              onPress={() => setCurrentTab(tabName)}
            >
              <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>
                {tabName === "Fresh Feed" ? "🔥 Feed" : tabName === "Archive" ? "📅 Archive" : "📩 Send"}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* SCREEN ROUTER */}
      <View style={{ flex: 1 }}>
        {currentTab === "Fresh Feed" && (
          <FeedScreen loading={loading} handleGenerateNews={handleGenerateNews} thought={thought} newsData={newsData} />
        )}
        {currentTab === "Archive" && (
          <ArchiveScreen archiveDates={archiveDates} handleSelectArchiveDate={handleSelectArchiveDate} />
        )}
        {currentTab === "Send Digest" && (
          <MailScreen emails={emails} setEmails={setEmails} handleSendNewsletter={handleSendNewsletter} currentNewsCount={newsData.length} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { paddingVertical: 14, backgroundColor: '#1e293b', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#334155' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#f8fafc' },
  headerDate: { fontSize: 12, color: '#64748b', marginTop: 2, fontWeight: '500' },

  // Tab Bar Custom Layout
  tabBar: { flexDirection: 'row', backgroundColor: '#1e293b', borderBottomWidth: 1, borderBottomColor: '#334155' },
  tabButton: { flex: 1, paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  activeTabButton: { borderBottomWidth: 3, borderBottomColor: '#38bdf8' },
  tabLabel: { color: '#94a3b8', fontSize: 13, fontWeight: 'bold' },
  activeTabLabel: { color: '#38bdf8' },

  // Splash Styles
  splashContainer: { flex: 1, backgroundColor: '#0f172a', justifyContent: 'center', alignItems: 'center' },
  splashEmoji: { fontSize: 70, marginBottom: 16 },
  splashTitle: { fontSize: 28, fontWeight: 'bold', color: '#f8fafc' },
  splashSubtitle: { fontSize: 13, color: '#64748b', marginTop: 8 }
});