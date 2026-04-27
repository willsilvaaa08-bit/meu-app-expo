import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Switch, ScrollView, Modal } from 'react-native';

export default function PerfilScreen({ route, navigation }) {
  const { nomeUsuario } = route.params || { nomeUsuario: "Atleta" };
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [notificacoes, setNotificacoes] = useState(true);
  
  // Estado para controlar a visibilidade dos Termos de Uso
  const [modalVisivel, setModalVisivel] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#121212' : '#F5F5F5' }]}>
      
      {/* BOTÃO VOLTAR */}
      <TouchableOpacity style={styles.btnVoltarTopo} onPress={() => navigation.goBack()}>
        <Text style={{ color: '#BBF246', fontSize: 16, fontWeight: 'bold' }}>❮ Voltar</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <Image 
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }} 
            style={styles.avatar} 
          />
          <Text style={[styles.nome, { color: isDarkMode ? '#FFF' : '#000' }]}>{nomeUsuario}</Text>
        </View>

        {/* CONFIGURAÇÕES */}
        <View style={styles.sessao}>
          <Text style={styles.tituloSessao}>PREFERÊNCIAS</Text>
          <View style={[styles.card, { backgroundColor: isDarkMode ? '#1E1E1E' : '#FFF' }]}>
            <View style={styles.item}>
              <Text style={[styles.textoItem, { color: isDarkMode ? '#FFF' : '#333' }]}>Tema Escuro</Text>
              <Switch 
                value={isDarkMode} 
                onValueChange={(val) => setIsDarkMode(val)}
                trackColor={{ false: "#767577", true: "#BBF246" }}
              />
            </View>
            <View style={styles.divisor} />
            <View style={styles.item}>
              <Text style={[styles.textoItem, { color: isDarkMode ? '#FFF' : '#333' }]}>Notificações</Text>
              <Switch 
                value={notificacoes} 
                onValueChange={(val) => setNotificacoes(val)}
                trackColor={{ false: "#767577", true: "#BBF246" }}
              />
            </View>
          </View>
        </View>

        {/* SOBRE O APP */}
        <View style={styles.sessao}>
          <Text style={styles.tituloSessao}>SOBRE</Text>
          <View style={[styles.card, { backgroundColor: isDarkMode ? '#1E1E1E' : '#FFF' }]}>
            
            {/* CLICAR AQUI ABRE OS TERMOS */}
            <TouchableOpacity style={styles.item} onPress={() => setModalVisivel(true)}>
              <Text style={[styles.textoItem, { color: isDarkMode ? '#FFF' : '#333' }]}>Termos de Uso</Text>
              <Text style={{ color: '#888' }}>❯</Text>
            </TouchableOpacity>

            <View style={styles.divisor} />
            <View style={styles.item}>
              <Text style={[styles.textoItem, { color: isDarkMode ? '#FFF' : '#333' }]}>Versão</Text>
              <Text style={{ color: '#888' }}>1.0.0</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.btnSair} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.txtSair}>ENCERRAR SESSÃO</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* --- JANELA DOS TERMOS DE USO  --- */}
      <Modal visible={modalVisivel} animationType="slide" transparent={true}>
        <View style={styles.modalFundo}>
          <View style={[styles.modalConteudo, { backgroundColor: isDarkMode ? '#1E1E1E' : '#FFF' }]}>
            <Text style={[styles.modalTitulo, { color: '#BBF246' }]}>Termos de Uso</Text>
            <ScrollView style={styles.modalTextoArea}>
              <Text style={{ color: isDarkMode ? '#DDD' : '#333', lineHeight: 20 }}>
                1. Ao utilizar o Gym Tracker, você concorda em manter uma rotina de treinos saudável.{"\n\n"}
                2. O aplicativo é apenas um guia e não substitui a orientação de um profissional de educação física.{"\n\n"}
                3. Este aplicativo é um projeto acadêmico para a disciplina de Programação Mobile.{"\n\n"}
                4. Respeite seus limites físicos e consulte um profissional.{"\n\n"}
              </Text>
            </ScrollView>
            <TouchableOpacity style={styles.btnFecharModal} onPress={() => setModalVisivel(false)}>
              <Text style={styles.txtFechar}>FECHAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  btnVoltarTopo: { position: 'absolute', top: 50, left: 20, zIndex: 10, padding: 10 },
  scrollContent: { paddingVertical: 100, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 30 },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 2, borderColor: '#BBF246' },
  nome: { fontSize: 24, fontWeight: 'bold', marginTop: 10 },
  sessao: { width: '90%', marginTop: 25 },
  tituloSessao: { color: '#BBF246', fontSize: 12, fontWeight: 'bold', marginBottom: 8, marginLeft: 5 },
  card: { borderRadius: 12, paddingHorizontal: 15, elevation: 2 },
  item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15 },
  textoItem: { fontSize: 16 },
  divisor: { height: 1, backgroundColor: '#333', opacity: 0.2 },
  btnSair: { marginTop: 40, backgroundColor: '#FF4444', paddingVertical: 15, width: '90%', borderRadius: 10, alignItems: 'center' },
  txtSair: { color: '#FFF', fontWeight: 'bold' },
  
  // Estilos do Modal
  modalFundo: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.8)' },
  modalConteudo: { width: '85%', height: '60%', borderRadius: 20, padding: 20, alignItems: 'center' },
  modalTitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  modalTextoArea: { marginBottom: 20 },
  btnFecharModal: { backgroundColor: '#BBF246', padding: 12, borderRadius: 10, width: '100%', alignItems: 'center' },
  txtFechar: { color: '#000', fontWeight: 'bold' }
});