// src/services/api.js
const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function listarUsuarios() {
  try {
    const resposta = await fetch(`${API_URL}/api/usuarios`, {
      headers: {
        'Content-Type': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
    });
    
    if (!resposta.ok) {
      throw new Error('Erro ao buscar usuários');
    }
    
    return await resposta.json();
  } catch (err) {
    console.error('Erro na requisição:', err);
    return [];
  }
}