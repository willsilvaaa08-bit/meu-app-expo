import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function DetalhesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Detalhes do Exercício</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Exercício: <Text style={styles.info}>Supino Reto</Text></Text>
        <Text style={styles.label}>Séries: <Text style={styles.info}>4 x 12</Text></Text>
        <Text style={styles.label}>Status: <Text style={{color: '#BBF246'}}>Pendente</Text></Text>
      </View>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
        <Text style={styles.btnTxt}>VOLTAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'center' },
  titulo: { color: '#BBF246', fontSize: 28, fontWeight: 'bold', marginBottom: 30 },
  card: { backgroundColor: '#1E1E1E', padding: 20, borderRadius: 15 },
  label: { color: '#888', fontSize: 18, marginBottom: 10 },
  info: { color: '#FFF', fontWeight: 'bold' },
  btn: { marginTop: 30, backgroundColor: '#BBF246', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnTxt: { fontWeight: 'bold', fontSize: 16 }
});     