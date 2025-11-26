import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Text, ScrollView, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorScreen from '../components/ErrorScreen';
import AmbientBackground from '../components/AmbientBackground';
import RainParticles from '../components/RainParticles';
import { fetchWeatherByCity } from '../api/weather';

export default function Home() {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [lastSearchedCity, setLastSearchedCity] = useState('');

    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }).start();
    }, []);

    const handleSearch = async (city) => {
        setLoading(true);
        setError(null);
        setWeatherData(null);
        setLastSearchedCity(city);

        try {
            const data = await fetchWeatherByCity(city);
            setWeatherData(data);
        } catch (err) {
            setError(city);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AmbientBackground weatherCode={weatherData?.weatherCode}>
            <RainParticles weatherCode={weatherData?.weatherCode} />
            <SafeAreaView style={styles.container}>
                <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
                    <ScrollView contentContainerStyle={styles.scrollContent}>
                        <Text style={styles.title}>Weather</Text>

                        <SearchBar onSearch={handleSearch} loading={loading} />

                        {loading && <LoadingSkeleton />}

                        {error && (
                            <ErrorScreen
                                error={error}
                                onRetry={() => setError(null)}
                                onSuggestionPress={(city) => handleSearch(city)}
                            />
                        )}

                        {weatherData && <WeatherCard data={weatherData} />}
                    </ScrollView>
                </Animated.View>
            </SafeAreaView>
        </AmbientBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 8,
        color: 'white',
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
});
