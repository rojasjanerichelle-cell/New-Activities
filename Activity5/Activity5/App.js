
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function App() {

  // Store the fetched Pokemon data
  const [pokemon, setPokemon] = useState(null);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Error state
  const [error, setError] = useState('');

  // Fetch data when the screen opens
  useEffect(() => {

    const fetchPokemon = async () => {
      try {

        const randomId = Math.floor(Math.random() * 151) + 1;

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${randomId}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch Pokemon data');
        }

        const data = await response.json();

        setPokemon(data);

      } catch (err) {

        setError(err.message);
        console.log('API Error:', err);

      } finally {

        setLoading(false);

      }
    };

    fetchPokemon();

  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Random Pokemon
      </Text>

      <Text style={styles.subtitle}>
        Discover a random Pokemon!
      </Text>

      {loading ? (

        <View style={styles.center}>
          <ActivityIndicator
            size="large"
            color="#6C63FF"
          />

          <Text style={styles.loadingText}>
            Loading Pokemon...
          </Text>
        </View>

      ) : error ? (

        <Text style={styles.error}>
          Error: {error}
        </Text>

      ) : pokemon ? (

        <View style={styles.card}>

          <Image
            source={{
              uri:
                pokemon.sprites.other?.['official-artwork']
                  ?.front_default ||
                pokemon.sprites.front_default
            }}
            style={styles.image}
            resizeMode="contain"
          />

          <Text style={styles.name}>
            {pokemon.name.toUpperCase()}
          </Text>

          <Text style={styles.id}>
            Pokemon #{pokemon.id}
          </Text>

          <Text style={styles.type}>
            Type: {pokemon.types
              .map(item => item.type.name)
              .join(', ')}
          </Text>

        </View>

      ) : null}

      <Text style={styles.footer}>
        Data from PokeAPI
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F0EEFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#5145A5',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: '#777099',
    marginBottom: 25,
  },

  center: {
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 10,
    color: '#666666',
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    elevation: 4,
  },

  image: {
    width: 230,
    height: 230,
  },

  name: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#5145A5',
    marginTop: 10,
  },

  id: {
    fontSize: 15,
    color: '#888888',
    marginTop: 5,
  },

  type: {
    fontSize: 16,
    color: '#6C63FF',
    fontWeight: 'bold',
    marginTop: 15,
  },

  error: {
    color: 'red',
    textAlign: 'center',
  },

  footer: {
    marginTop: 25,
    fontSize: 12,
    color: '#888888',
  },

});
