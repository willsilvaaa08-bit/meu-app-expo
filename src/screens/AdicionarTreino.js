import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView 
} from 'react-native';
import { ref, push, set } from "firebase/database";
import { database } from "../firebase";

export default function AdicionarTreino({ navigation }) {
  const [nome, setNome] = useState('');
  const [series, setSeries] = useState('');
  const [reps, setReps] = useState('');

  // A FUNÇÃO COMEÇA AQUI
  const salvarNoFirebase = async () => {
    console.log("------- TESTE DE CONEXÃO -------");
    console.log("1. Botão clicado!");

    if (!nome || !series || !reps) {
      console.log("ERRO: Campos vazios.");
      Alert.alert("Campos Vazios", "Preencha tudo primeiro!");
      return;
    }

    try {
      console.log("2. Tentando acessar o banco...");
      const treinosRef = ref(database, 'treinos');
      const novoTreinoRef = push(treinosRef);

      console.log("3. Enviando dados...");
      await set(novoTreinoRef, {
        titulo: nome,
        sub: `${series} Séries x ${reps} Reps`,
        criadoEm: new Date().getTime(),
      });

      console.log("4. SUCESSO!");
      Alert.alert("Sucesso", "Treino salvo!");
      navigation.goBack();
    } catch (error) {
      console.log("!!! ERRO NO FIREBASE:", error.message);
      Alert.alert("Falha na conexão", error.message);
    }
  }; // A FUNÇÃO TERMINA AQUI

  // O RETURN PRECISA ESTAR DENTRO DO 'export default function'
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <TouchableOpacity style={styles.btnVoltarTopo} onPress={() => navigation.goBack()}>
        <Text style={styles.txtVoltarVerde}>❮ Voltar</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={styles.titulo}>Novo Exercício</Text>
          <Text style={styles.subtitulo}>Adicione um exercício à sua rotina</Text>
        </View>

        <View style={styles.formulario}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>NOME DO EXERCÍCIO</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: Supino Reto" 
              placeholderTextColor="#555"
              onChangeText={setNome}
              value={nome}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>SÉRIES</Text>
              <TextInput 
                style={styles.input} 
                keyboardType="numeric"
                onChangeText={setSeries}
                value={series}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>REPS</Text>
              <TextInput 
                style={styles.input} 
                keyboardType="numeric"
                onChangeText={setReps}
                value={reps}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.btnSalvar} onPress={salvarNoFirebase}>
            <Text style={styles.txtSalvar}>CONFIRMAR EXERCÍCIO</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  scrollContent: { padding: 25, paddingTop: 120, alignItems: 'center' },
  btnVoltarTopo: { position: 'absolute', top: 50, left: 20, zIndex: 10, padding: 10 },
  txtVoltarVerde: { color: '#BBF246', fontSize: 16, fontWeight: 'bold' },
  header: { alignItems: 'center', marginBottom: 40 },
  titulo: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  subtitulo: { color: '#BBF246', fontSize: 14, marginTop: 8 },
  formulario: { width: '100%' },
  inputGroup: { marginBottom: 20 },
  label: { color: '#BBF246', fontSize: 12, fontWeight: 'bold', marginBottom: 8 },
  input: { backgroundColor: '#1E1E1E', color: '#FFF', padding: 18, borderRadius: 12, fontSize: 16, borderWidth: 1, borderColor: '#333' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  btnSalvar: { backgroundColor: '#BBF246', padding: 20, borderRadius: 15, alignItems: 'center', marginTop: 20 },
  txtSalvar: { color: '#000', fontWeight: 'bold', fontSize: 16 }
});   