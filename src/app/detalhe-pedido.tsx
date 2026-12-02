// src/app/detalhe-pedido.tsx

import { Feather, Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function DetalhePedidoScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Dados recebidos do pedido selecionado
  const ong = params.ong ? String(params.ong) : 'ONG Parceira';
  const titulo = params.titulo ? String(params.titulo) : 'Título do Pedido';
  const descricao = params.descricao ? String(params.descricao) : 'Descrição detalhada do pedido.';
  const meta = params.meta ? String(params.meta) : 'Meta não informada';

  // Estados do formulário de ajuda
  const [tipoAjuda, setTipoAjuda] = useState<'material' | 'dinheiro'>('material');
  const [quantidade, setQuantidade] = useState('');

  const handleIrParaDoacaoDelivery = () => {
    if (!quantidade) {
      Alert.alert('Atenção', 'Por favor, informe a quantidade ou o valor que deseja doar.');
      return;
    }

    router.push({
      pathname: '/doacao-delivery',
      params: {
        ong,
        tituloPedido: titulo,
        tipoAjuda,
        quantidade,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A93B4" />

      {/* Cabeçalho */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Feather name="chevron-left" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>DETALHES DO PEDIDO</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Cartão Branco Arredondado */}
      <View style={styles.contentContainer}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          {/* Info da ONG e Pedido */}
          <View style={styles.detalheBox}>
            <View style={styles.ongBadge}>
              <Ionicons name="business" size={14} color="#1A93B4" />
              <Text style={styles.ongText}>{ong}</Text>
            </View>

            <Text style={styles.tituloPedido}>{titulo}</Text>
            <Text style={styles.descricaoPedido}>{descricao}</Text>

            <View style={styles.metaBox}>
              <Ionicons name="flag-outline" size={16} color="#666" />
              <Text style={styles.metaLabel}>Meta do pedido: <Text style={styles.metaVal}>{meta}</Text></Text>
            </View>
          </View>

          {/* Seção de Escolha de Ajuda */}
          <Text style={styles.sectionTitle}>Como deseja ajudar?</Text>

          <View style={styles.tipoContainer}>
            <TouchableOpacity
              style={[styles.tipoBtn, tipoAjuda === 'material' && styles.tipoBtnAtivo]}
              onPress={() => setTipoAjuda('material')}
              activeOpacity={0.8}
            >
              <Ionicons 
                name="gift-outline" 
                size={22} 
                color={tipoAjuda === 'material' ? '#FFF' : '#1A93B4'} 
              />
              <Text style={[styles.tipoBtnText, tipoAjuda === 'material' && styles.tipoBtnTextAtivo]}>
                Material
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tipoBtn, tipoAjuda === 'dinheiro' && styles.tipoBtnAtivo]}
              onPress={() => setTipoAjuda('dinheiro')}
              activeOpacity={0.8}
            >
              <Ionicons 
                name="cash-outline" 
                size={22} 
                color={tipoAjuda === 'dinheiro' ? '#FFF' : '#1A93B4'} 
              />
              <Text style={[styles.tipoBtnText, tipoAjuda === 'dinheiro' && styles.tipoBtnTextAtivo]}>
                Dinheiro (R$)
              </Text>
            </TouchableOpacity>
          </View>

          {/* Input de Quantidade / Valor */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              {tipoAjuda === 'dinheiro' ? 'Qual o valor da doação? (R$)' : 'Qual a quantidade de itens?'}
            </Text>
            <TextInput
              style={styles.input}
              placeholder={tipoAjuda === 'dinheiro' ? 'Ex: 50,00' : 'Ex: 5'}
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={quantidade}
              onChangeText={setQuantidade}
            />
          </View>

          {/* Botão de Avançar para o Delivery */}
          <TouchableOpacity style={styles.button} onPress={handleIrParaDoacaoDelivery} activeOpacity={0.8}>
            <Text style={styles.buttonText}>AVANÇAR PARA ENTREGA</Text>
          </TouchableOpacity>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A93B4',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingHorizontal: 25,
    paddingTop: 25,
  },
  scrollContent: {
    paddingBottom: 30,
    gap: 20,
  },
  detalheBox: {
    backgroundColor: '#F9FBFB',
    borderWidth: 1.5,
    borderColor: '#BCE3EA',
    borderRadius: 20,
    padding: 20,
    gap: 10,
  },
  ongBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#DDF0F5',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  ongText: {
    fontSize: 12,
    color: '#1A93B4',
    fontWeight: 'bold',
  },
  tituloPedido: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  descricaoPedido: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  metaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 5,
    borderTopWidth: 1,
    borderTopColor: '#E2EEF1',
    paddingTop: 10,
  },
  metaLabel: {
    fontSize: 13,
    color: '#666',
  },
  metaVal: {
    fontWeight: 'bold',
    color: '#1A93B4',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#444',
  },
  tipoContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  tipoBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: '#1A93B4',
    borderRadius: 15,
    paddingVertical: 12,
    backgroundColor: '#FFF',
  },
  tipoBtnAtivo: {
    backgroundColor: '#1A93B4',
  },
  tipoBtnText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A93B4',
  },
  tipoBtnTextAtivo: {
    color: '#FFF',
  },
  inputGroup: {
    width: '100%',
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A93B4',
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#1A93B4',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FFF',
  },
  button: {
    height: 48,
    backgroundColor: '#1A93B4',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});