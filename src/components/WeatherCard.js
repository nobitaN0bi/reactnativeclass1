import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { getWeatherDescription, getWeatherEmoji } from '../utils/helpers';
import GlassCard from './GlassCard';
import DetailGrid from './DetailGrid';
import ForecastPreview from './ForecastPreview';
import SunAnimation from './SunAnimation';
import CloudAnimation from './CloudAnimation';

export default function WeatherCard({ data }) {
    const renderWeatherIcon = (code) => {
        // Clear sky (0)
        if (code === 0) return <SunAnimation />;

        // Cloudy (1-3) or Fog (45-48)
        if ((code >= 1 && code <= 3) || (code >= 45 && code <= 48)) return <CloudAnimation />;

        // Default to emoji for others (Rain/Snow handled by particles, but icon still useful)
        return <Text style={styles.emoji}>{getWeatherEmoji(code)}</Text>;
    };

    return (
        <GlassCard style={styles.card}>
            <View style={styles.header}>
                {renderWeatherIcon(data.weatherCode)}

                <View style={styles.headerText}>
                    <Text style={styles.city}>{data.city} {data.country}</Text>
                    <Text style={styles.temperature}>{Math.round(data.temperature)}°</Text>
                </View>
            </View>

            <Text style={styles.description}>
                {getWeatherDescription(data.weatherCode)} • Feels like {Math.round(data.feelsLike)}°
            </Text>

            <DetailGrid data={data} />

            <ForecastPreview forecast={data.forecast} />
        </GlassCard>
    );
}

const styles = StyleSheet.create({
    card: {
        margin: 16,
    },
    header: {
        alignItems: 'center',
    },
    headerText: {
        alignItems: 'center',
        marginTop: 8,
    },
    emoji: {
        fontSize: 80,
        marginBottom: 8,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 4 },
        textShadowRadius: 8,
    },
    city: {
        fontSize: 24,
        fontWeight: '700',
        color: 'white',
        marginBottom: 4,
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    temperature: {
        fontSize: 72,
        fontWeight: '800',
        color: 'white',
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
        lineHeight: 80,
    },
    description: {
        fontSize: 18,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 8,
        fontWeight: '500',
        textAlign: 'center',
    },
});
