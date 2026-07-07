
import React from 'react';
import { StyleSheet, Text, View, Image, StatusBar } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      
      {/*  EMOJI KI JAGAH CUSTOM ICON */}
      <Image 
        source={require('../../android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png')} 
        style={styles.splashIcon}
      />
      
      <Text style={styles.splashTitle}>AI News Digest</Text>
      <Text style={styles.splashSubtitle}>Your Daily Tech Intelligence</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashIcon: {
    width: 100,         // Icon ka size yahan se chhota-bada kar sakte ho
    height: 100,
    marginBottom: 20,   // Title se thodi doori banane ke liye
    borderRadius: 20,   // Agar icon ke corners thode round karne hon
  },
  splashTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f8fafc',
    letterSpacing: 1,
  },
  splashSubtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 8,
  },
});