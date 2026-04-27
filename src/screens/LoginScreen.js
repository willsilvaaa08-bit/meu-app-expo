import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert, KeyboardAvoidingView, Platform } from 'react-native';

// Importando o Firebase
import { auth } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [isCadastro, setIsCadastro] = useState(false);

  const gerenciarAcesso = () => {
    if (!email || !senha) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    const emailLimpo = email.trim();

   if (isCadastro) {
    console.log("LOG: Chamando Firebase Auth...");
    
    createUserWithEmailAndPassword(auth, email.trim(), senha)
      .then((userCredential) => {
        console.log("LOG: Usuário criado!");
        Alert.alert("Sucesso", "Conta criada!");
        setIsCadastro(false);
      })
      .catch((error) => {
        // Isso aqui vai impedir o 'undefined' e mostrar o erro real
        console.log("LOG ERRO COMPLETO:", JSON.stringify(error));
        Alert.alert("Erro", error.message || "Erro desconhecido");
      });
}
    else {
      // LÓGICA DE LOGIN
      signInWithEmailAndPassword(auth, emailLimpo, senha)
        .then(() => {
          navigation.navigate('Home', { nome: emailLimpo.split('@')[0] });
        })
        .catch((error) => {
          Alert.alert("Erro", "E-mail ou senha incorretos.");
        });
    }
  };

  // O RETURN PRECISA ESTAR AQUI DENTRO
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.inner}>
        <Image       
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/8434/8434005.png' }} 
          style={styles.logo} 
        />
        <Text style={styles.titulo}>{isCadastro ? 'CRIAR CONTA' : 'GYM TRACKER'}</Text>
        
        <TextInput 
          style={styles.input}
          placeholder="E-mail"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <TextInput 
          style={styles.input}
          placeholder="Senha"
          placeholderTextColor="#888"
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity style={styles.botao} onPress={gerenciarAcesso}>
          <Text style={styles.textoBotao}>{isCadastro ? 'CADASTRAR' : 'ENTRAR'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsCadastro(!isCadastro)} style={styles.link}>
          <Text style={styles.textoLink}>
            {isCadastro ? 'Já tem conta? Faça login' : 'Não tem conta? Cadastre-se aqui'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  inner: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  logo: { width: 100, height: 100, marginBottom: 10 },
  titulo: { color: '#BBF246', fontSize: 28, fontWeight: 'bold', marginBottom: 40 },
  input: { width: '100%', backgroundColor: '#1E1E1E', color: '#FFF', padding: 15, borderRadius: 10, marginBottom: 15 },
  botao: { width: '100%', backgroundColor: '#BBF246', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  textoBotao: { color: '#000', fontWeight: 'bold', fontSize: 18 },
  link: { marginTop: 20 },
  textoLink: { color: '#BBF246', fontSize: 14 }
}); 