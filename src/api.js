// Substitua pelo IP da sua máquina na rede local e pela porta do Spring Boot (geralmente 8080)
export const API_URL = 'http://192.168.56.1:8080'; // <-- Troque pelo seu IP local real

export async function listarUsuarios() {
  try {
    const resposta = await fetch(`${API_URL}/api/usuarios`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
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