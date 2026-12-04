// src/app/cadastro-ong.tsx
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { API_URL } from '../../api';

export default function CadastroONGScreen() {
  const router = useRouter();
  const [form, setForm] = useState({
    nome: '',
    cnpj: '',
    responsavel: '',
    cep: '',
    alvara: '',
    email: '',
    descricao: '',
    senha: '',
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCadastrarONG = async () => {
    console.log("Botão de ONG clicado!");

    if (!form.nome || !form.cnpj || !form.email || !form.senha) {
        Alert.alert('Atenção', 'Por favor, preencha os campos obrigatórios');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/usuarios`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify(form),
        });

        // Lê a resposta do servidor (pode ser JSON ou texto)
        const data = await response.text();
        
       if (response.ok) {
    Alert.alert('Sucesso', 'Cadastro de ONG realizado com sucesso!');
    router.push('/login'); // Coloque o caminho correto da página de destino
} else {
            // Se o back-end recusar (ex: CNPJ duplicado ou erro 400/500)
            Alert.alert('Erro ao cadastrar', 'Detalhes: ' + data);
            console.log("Erro retornado pelo servidor:", data);
        }
    } catch (error) {
        console.log('Erro de conexão:', error);
        Alert.alert('Erro', 'Não foi possível conectar ao servidor.');
    }
};

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/images/UNIONG.png')}
          style={styles.imagem}
        />
      </View>

      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <TextInput
            style={styles.input}
            placeholder="Nome da ONG"
            placeholderTextColor="#9EA5B1"
            value={form.nome}
            onChangeText={(v) => handleChange('nome', v)}
          />
          <TextInput
            style={styles.input}
            placeholder="CNPJ"
            placeholderTextColor="#9EA5B1"
            keyboardType="numeric"
            value={form.cnpj}
            onChangeText={(v) => handleChange('cnpj', v)}
          />
          <TextInput
            style={styles.input}
            placeholder="Responsável"
            placeholderTextColor="#9EA5B1"
            value={form.responsavel}
            onChangeText={(v) => handleChange('responsavel', v)}
          />
          <TextInput
            style={styles.input}
            placeholder="CEP da ONG"
            placeholderTextColor="#9EA5B1"
            keyboardType="numeric"
            value={form.cep}
            onChangeText={(v) => handleChange('cep', v)}
          />
          <TextInput
            style={styles.input}
            placeholder="Alvará"
            placeholderTextColor="#9EA5B1"
            value={form.alvara}
            onChangeText={(v) => handleChange('alvara', v)}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#9EA5B1"
            keyboardType="email-address"
            autoCapitalize="none"
            value={form.email}
            onChangeText={(v) => handleChange('email', v)}
          />
          <TextInput
            style={styles.input}
            placeholder="Descrição"
            placeholderTextColor="#9EA5B1"
            value={form.descricao}
            onChangeText={(v) => handleChange('descricao', v)}
          />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#9EA5B1"
            secureTextEntry
            value={form.senha}
            onChangeText={(v) => handleChange('senha', v)}
          />

          <TouchableOpacity 
    style={[styles.button, { zIndex: 999, elevation: 5 }]} 
    onPress={() => {
        console.log("Botão de ONG clicado!");
        handleCadastrarONG();
    }}
>
    <Text style={styles.buttonText}>CADASTRAR</Text>
</TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#169BBA' },
  card: { flex: 1, backgroundColor: '#FFFFFF', borderTopLeftRadius: 32, borderTopRightRadius: 32, paddingHorizontal: 28, paddingTop: 28 },
  logoContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 20 },
  imagem: { width: 150, height: 150, resizeMode: 'contain' },
  input: { height: 46, borderWidth: 1, borderColor: '#169BBA', borderRadius: 23, paddingHorizontal: 20, marginBottom: 12, fontSize: 13 },
  button: { height: 48, backgroundColor: '#169BBA', borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 24 },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
});