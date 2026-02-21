  import { StatusBar } from 'expo-status-bar';
  import { StyleSheet, Text, View, Button } from 'react-native';
  import { useState } from 'react';

  export default function App() {
    const [count, setCount] = useState(0);

    return (
      <View style={styles.container}>
        
        <View style={styles.card}>
          <Text style={styles.judul}>PROFIL MAHASISWA</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Nama</Text>
            <Text style={styles.titikDua}>:</Text>
            <Text style={styles.isi}>Sultan Muhammad Fachlid Jakarai</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>NIM</Text>
            <Text style={styles.titikDua}>:</Text>
            <Text style={styles.isi}>2410501011</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Prodi</Text>
            <Text style={styles.titikDua}>:</Text>
            <Text style={styles.isi}>D3 Sistem Informasi</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Angkatan</Text>
            <Text style={styles.titikDua}>:</Text>
            <Text style={styles.isi}>2024</Text>
          </View>

          <View style={styles.spacer} />

          <Text style={styles.counter}>
            Tombol Sapa ditekan: <Text style={{fontWeight: 'bold'}}>{count} kali</Text>
          </Text>

          <View style={styles.buttonContainer}>
            <Button
              title="SAPA SAYA"
              onPress={() => setCount(count + 1)}
              color="#2196F3"
            />
          </View>
        </View>

        <StatusBar style="auto" />
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f5f5f5',
      justifyContent: 'center',
      alignItems: 'center',
    },
    card: {
      backgroundColor: 'white',
      padding: 25,
      borderRadius: 15,
      width: '90%',
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
    },
    judul: {
      fontSize: 20,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 25,
      color: '#333',
      letterSpacing: 1,
    },
    row: {
      flexDirection: 'row',
      marginBottom: 8,
    },
    label: {
      width: 80,
      fontSize: 15,
      color: '#555',
    },
    titikDua: {
      width: 20,
      fontSize: 15,
      color: '#555',
    },
    isi: {
      flex: 1,
      fontSize: 15,
      fontWeight: '500',
      color: '#000',
    },
    spacer: {
      height: 20,
    },
    counter: {
      fontSize: 16,
      textAlign: 'center',
      marginBottom: 15,
    },
    buttonContainer: {
      borderRadius: 10,
      overflow: 'hidden',
    },
  });