import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
// IMPORTANTE: Adicionando imports do Firebase
import { ref, onValue, remove } from 'firebase/database';
import { database } from '../firebase'; 

export default function HomeScreen({ route, navigation }) {
  // Pega o nome vindo do Login
  const { nome } = route.params || { nome: 'Atleta' };

  // Lista dinâmica que virá do Firebase
  const [treinos, setTreinos] = useState([]);

  // EFEITO PARA BUSCAR DADOS NO FIREBASE EM TEMPO REAL
  useEffect(() => {
    const treinosRef = ref(database, 'treinos');

    // onValue fica vigiando o banco. Se você adicionar em outra tela, aqui atualiza sozinho!
    const unsub = onValue(treinosRef, (snapshot) => {
      const dados = snapshot.val();
      if (dados) {
        // Converte o objeto do Firebase em Array
        const listaFormatada = Object.keys(dados).map(key => ({
          id: key,
          ...dados[key]
        }));
        setTreinos(listaFormatada);
      } else {
        setTreinos([]); // Se o banco estiver vazio
      }
    });

    return () => unsub(); // Limpa a conexão ao fechar
  }, []);

  // Função para EXCLUIR do Firebase (Garante ponto extra!)
  const excluirTreino = (id) => {
    Alert.alert(
      "Excluir Treino",
      "Tem certeza que deseja remover esta rotina ?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Excluir", 
          style: "destructive", 
          onPress: () => {
            // DELETA NO FIREBASE
            const itemRef = ref(database, `treinos/${id}`);
            remove(itemRef)
              .then(() => Alert.alert("Sucesso", "Treino removido!"))
              .catch((error) => Alert.alert("Erro", error.message));
          } 
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, <Text style={styles.nomeVerde}>{nome}!</Text></Text>
          <Text style={styles.subGreeting}>Bora treinar hoje?</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Perfil', { nomeUsuario: nome })}>
           <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }} style={styles.perfilIcon} />
        </TouchableOpacity>
      </View>

      <Text style={styles.secao}>Minhas Rotinas</Text>

      <FlatList
        data={treinos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Se o item não tiver imagem no banco, usa uma padrão */}
            <Image 
              source={{ uri: item.img || 'https://cdn-icons-png.flaticon.com/512/2548/2548530.png' }} 
              style={styles.icon} 
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.titulo}</Text>
              <Text style={styles.cardSub}>{item.sub}</Text>
            </View>
            
            <TouchableOpacity onPress={() => excluirTreino(item.id)}>
               <Text style={styles.btnExcluir}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhum treino encontrado.</Text>}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('NovoTreino')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 30 },
  greeting: { color: '#FFF', fontSize: 22 },
  nomeVerde: { color: '#BBF246', fontWeight: 'bold', fontSize: 26 },
  subGreeting: { color: '#888', fontSize: 14 },
  perfilIcon: { width: 45, height: 45, borderRadius: 22 },
  secao: { color: '#FFF', fontSize: 18, marginBottom: 15, fontWeight: 'bold' },
  card: { backgroundColor: '#1E1E1E', flexDirection: 'row', padding: 15, borderRadius: 15, marginBottom: 12, alignItems: 'center' },
  icon: { width: 40, height: 40, marginRight: 15 },
  cardTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  cardSub: { color: '#888', fontSize: 12 },
  btnExcluir: { fontSize: 20, padding: 5 },
  vazio: { color: '#555', textAlign: 'center', marginTop: 50 },
  fab: { position: 'absolute', bottom: 30, right: 30, backgroundColor: '#BBF246', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
  fabText: { fontSize: 30, fontWeight: 'bold' }
});