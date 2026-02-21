import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const theme = {
    bg: isDarkMode ? '#121212' : '#F5F5F5',
    card: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    textTitle: isDarkMode ? '#FFFFFF' : '#333333',
    textContent: isDarkMode ? '#BBBBBB' : '#555555',
    border: isDarkMode ? '#333333' : '#EEEEEE',
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.body}>
        
        <Image 
          source={require('./assets/ME.jpeg')} 
          style={[styles.profileImage, { borderColor: theme.card, marginTop: 60 }]}
        />

        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.nama, { color: theme.textTitle }]}>Sultan Muhammad Fachlid Jakarai</Text>
          <Text style={{ color: theme.textContent }}>NIM: 2410501011</Text>
          <Text style={{ color: theme.textContent }}>Prodi: D3 Sistem Informasi</Text>
          <Text style={{ color: theme.textContent }}>Angkatan: 2024</Text>
        </View>

        <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.textTitle, borderBottomColor: theme.border }]}>Bio Singkat</Text>
          <Text style={[styles.textContent, { color: theme.textContent }]}>
            Saya adalah mahasiswa yang sangat antusias belajar teknologi baru. 
            Saat ini saya sedang fokus mempelajari dasar-dasar pengembangan aplikasi mobile. 
            Saya percaya bahwa teknologi dapat memberikan solusi untuk banyak masalah di sekitar kita.
          </Text>
        </View>

        <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.textTitle, borderBottomColor: theme.border }]}>Skill & Hobi</Text>
          <Text style={[styles.textContent, { color: theme.textContent }]}>• Dasar Pemrograman JavaScript</Text>
          <Text style={[styles.textContent, { color: theme.textContent }]}>• Desain Grafis Dasar</Text>
          <Text style={[styles.textContent, { color: theme.textContent }]}>• Bermain Game & Olahraga</Text>
        </View>

        <View style={styles.interactiveContainer}>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: isDarkMode ? '#FFD700' : '#333' }]} 
            onPress={toggleDarkMode}
          >
            <Text style={[styles.buttonText, { color: isDarkMode ? '#000' : '#FFF' }]}>
              {isDarkMode ? 'LIGHT MODE' : 'DARK MODE'}
            </Text>
          </TouchableOpacity>
        </View>

      </View>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  body: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 5,
    backgroundColor: '#CCC',
  },
  card: {
    width: '100%',
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    alignItems: 'center',
    borderWidth: 1,
  },
  nama: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
  },
  section: {
    width: '100%',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    borderWidth: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    paddingBottom: 5,
    marginBottom: 10,
  },
  textContent: {
    fontSize: 14,
    lineHeight: 22,
  },
  interactiveContainer: {
    marginTop: 30,
    width: '100%',
    alignItems: 'center',
  },
  button: {
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 30,
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
});