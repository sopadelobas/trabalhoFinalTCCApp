import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { API_URL } from '../../api';

export default function AnexoPontoColeta() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleEnviarImagem = async () => {
    if (!imageUri) {
      Alert.alert('Atenção', 'Selecione uma imagem primeiro!');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      
      // Extrai o nome do ficheiro da URI
      const filename = imageUri.split('/').pop() || 'image.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : `image/jpeg`;

      // Adiciona o ficheiro ao FormData
      formData.append('file', {
        uri: imageUri,
        name: filename,
        type,
      } as any);

      // Substitua '/api/pontos-coleta/upload' pela rota correspondente no seu backend
      const response = await fetch(`${API_URL}/api/pontos-coleta/upload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      if (response.ok) {
        Alert.alert('Sucesso', 'Imagem enviada com sucesso!');
        setImageUri(null);
      } else {
        Alert.alert('Erro', 'O servidor rejeitou o envio da imagem.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Erro de Conexão', 'Não foi possível conectar ao servidor para enviar a imagem.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Feather name="camera" size={24} color="#FFF" />
        <Text style={styles.buttonText}>
          {imageUri ? 'Alterar Imagem' : 'Selecionar Imagem'}
        </Text>
      </TouchableOpacity>

      {imageUri && (
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#169BBA', marginTop: 15 }]} 
          onPress={handleEnviarImagem}
          disabled={loading}
        >
          <Feather name="upload" size={24} color="#FFF" />
          <Text style={styles.buttonText}>
            {loading ? 'A enviar...' : 'Enviar para o Servidor'}
          </Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});