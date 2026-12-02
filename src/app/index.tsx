import { Redirect } from 'expo-router';
import { API_URL } from '../../api';

export default function Index() {
  return <Redirect href="/login" />;
}