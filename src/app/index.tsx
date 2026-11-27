import { Redirect } from 'expo-router';
import { API_URL } from '../../api';

fetch(`${API_URL}/api/usuarios`)
  .then(res => res.json())
  .then(dados => console.log(dados))
  .catch(err => console.error(err));
export default function Index() {
  return <Redirect href="/login" />;
}