// src/app/pedidos.tsx

import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function PedidosScreen() {
  const router = useRouter();

  // Lista de exemplo de pedidos feitos por ONGs
  const [pedidos] = useState([
    {
      id: '1',
      ong: 'ONG Esperança Viva',
      titulo: 'Arrecadação de Alimentos não perecíveis',
      descricao: 'Precisamos de 50 cestas básicas para famílias carentes da comunidade local.',
      meta: '50 cestas',
    },
    {
      id: '2',
      ong: 'Instituto Mão Amiga',
      titulo: 'Doação de Material Escolar',
      descricao: 'Cadernos, lápis e mochilas para o início do ano letivo das crianças.',
      meta: '120 kits',
    },
    {
      id: '3',
      ong: 'Projeto Sorriso Animal',
      titulo: 'Ração para Cães e Gatos',
      descricao: 'Estamos com o estoque baixo de ração e precisamos de ajuda urgente.',
      meta: '80 kg',
    },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A93B4" />

      {/* Cabeçalho */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Feather name="chevron-left" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PEDIDOS DAS ONGS</Text>
        <View style={{ width: 28 }} /> {/* Espaçador para alinhar o título */}
      </View>

      {/* Cartão Branco Arredondado */}
      <View style={styles.contentContainer}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.subtitle}>Escolha um pedido para apoiar:</Text>

          {pedidos.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.8}
              onPress={() =>
                router.push({
                  pathname: '/detalhe-pedido',
                  params: {
                    ong: item.ong,
                    titulo: item.titulo,
                    descricao: item.descricao,
                    meta: item.meta,
                  },
                })
              }
            >
              <View style={styles.cardHeader}>
                <Ionicons name="business-outline" size={20} color="#1A93B4" />
                <Text style={styles.ongName}>{item.ong}</Text>
              </View>

              <Text style={styles.cardTitle}>{item.titulo}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{item.descricao}</Text>

              <View style={styles.cardFooter}>
                <Text style={styles.metaText}>Meta: {item.meta}</Text>
                <View style={styles.ajudarBtn}>
                  <Text style={styles.ajudarBtnText}>Ver Detalhes</Text>
                  <Feather name="chevron-right" size={14} color="#1A93B4" />
                </View>
              </View>
            </TouchableOpacity>
          ))}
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
    gap: 15,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#555',
    marginBottom: 5,
  },
  card: {
    borderWidth: 1.5,
    borderColor: '#BCE3EA',
    borderRadius: 20,
    padding: 18,
    backgroundColor: '#FFF',
    gap: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ongName: {
    fontSize: 13,
    color: '#1A93B4',
    fontWeight: 'bold',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  cardDesc: {
    fontSize: 13,
    color: '#666',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F4F6',
    paddingTop: 10,
  },
  metaText: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  ajudarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ajudarBtnText: {
    fontSize: 13,
    color: '#1A93B4',
    fontWeight: 'bold',
  },
});