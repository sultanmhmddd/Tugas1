import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';

export default function Kalkulator() {
  const [angkaA, setAngkaA] = useState('');
  const [angkaB, setAngkaB] = useState('');
  const [hasil, setHasil] = useState(null);
  const [operasi, setOperasi] = useState('');

  const hitung = (op) => {
    if (angkaB === '') {
      Alert.alert("Error", "Kolom B harus diisi!");
      return;
    }

    const a = parseFloat(angkaA);
    const b = parseFloat(angkaB);

    let res = 0;
    if (op === '+') {
      res = a + b;
    } else if (op === '-') {
      res = a - b;
    } else if (op === 'x') {
      res = a * b;
    } else if (op === '/') {
      res = a / b;
    }

    setHasil(res);
    setOperasi(op);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kalkulator</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Angka A"
        keyboardType="numeric"
        value={angkaA}
        onChangeText={setAngkaA}
      />

      <TextInput
        style={styles.input}
        placeholder="Masukkan Angka B"
        keyboardType="numeric"
        value={angkaB}
        onChangeText={setAngkaB}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => hitung('+')}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => hitung('-')}>
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => hitung('x')}>
          <Text style={styles.buttonText}>x</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => hitung('/')}>
          <Text style={styles.buttonText}>/</Text>
        </TouchableOpacity>
      </View>

      {hasil !== null && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            {angkaA} {operasi} {angkaB} = {hasil}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 15,
    width: '22%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#000',
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
  },
});