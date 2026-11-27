export const API_URL = process.env.EXPO_PUBLIC_API_URL;

export default async function buscarDados(rota) {
  try {
    const resposta = await fetch(`${API_URL}${rota}`);
    return await resposta.json();
  } catch (erro) {
    console.error("Erro na requisição:", erro);
    throw erro;
  }
}
