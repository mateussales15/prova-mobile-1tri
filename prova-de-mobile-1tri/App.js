import React, { useState } from 'react';
import {
  View, Text, Image, TouchableOpacity,
  ActivityIndicator, StyleSheet, SafeAreaView,
} from 'react-native';

// The Dog CEO API retorna fotos aleatórias de cachorros — sem autenticação
const API_URL = 'https://dog.ceo/api/breeds/image/random';

export default function App() {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);
  const [breed, setBreed]       = useState('');

  const fetchPet = async () => {
    setLoading(true);
    setError(null);
    try {
      const res  = await fetch(API_URL);
      const data = await res.json();
      if (data.status !== 'success') throw new Error('Falha na API');

      // extrai a raça a partir da URL  →  /breeds/labrador/...
      const parts = data.message.split('/');
      const breedName = parts[4]?.replace(/-/g, ' ') ?? 'desconhecida';
      setBreed(breedName);
      setImageUrl(data.message);
    } catch (e) {
      setError('Não foi possível buscar a imagem. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🐶 Pet do dia</Text>

      <View style={styles.imageBox}>
        {loading ? (
          <ActivityIndicator size="large" color="#7F77DD" />
        ) : imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <Text style={styles.placeholder}>Pressione o botão para buscar um pet</Text>
        )}
      </View>

      {breed ? <Text style={styles.breed}>Raça: {breed}</Text> : null}
      {error  ? <Text style={styles.error}>{error}</Text>  : null}

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={fetchPet}
        disabled={loading}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Buscando...' : 'Buscar novo pet 🐾'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#F8F7FF' },
  title:          { fontSize: 26, fontWeight: '600', marginBottom: 24, color: '#26215C' },
  imageBox:       { width: 300, height: 300, borderRadius: 20, backgroundColor: '#EEEDFE', alignItems: 'center', justifyContent: 'center', marginBottom: 16, overflow: 'hidden' },
  image:          { width: 300, height: 300 },
  placeholder:    { color: '#7F77DD', textAlign: 'center', paddingHorizontal: 24, fontSize: 15 },
  breed:          { fontSize: 14, color: '#534AB7', textTransform: 'capitalize', marginBottom: 4 },
  error:          { fontSize: 13, color: '#A32D2D', marginBottom: 8, textAlign: 'center' },
  button:         { backgroundColor: '#7F77DD', paddingVertical: 14, paddingHorizontal: 40, borderRadius: 14, marginTop: 12 },
  buttonDisabled: { opacity: 0.5 },
  buttonText:     { color: '#fff', fontSize: 16, fontWeight: '600' },
});