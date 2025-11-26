import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getWeatherEmoji } from '../utils/helpers';

export default function ForecastPreview({ forecast }) {
    if (!forecast || forecast.length === 0) return null;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Forecast Preview</Text>
            <View style={styles.row}>
                {forecast.map((item, index) => {
                    const date = new Date(item.time);
                    const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                    return (
                        <View key={index} style={styles.item}>
                            <Text style={styles.time}>{time}</Text>
                            <Text style={styles.emoji}>{getWeatherEmoji(item.code)}</Text>
                            <Text style={styles.temp}>{Math.round(item.temp)}°</Text>
                        </View>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 12,
        width: '100%',
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
    },
    title: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 12,
        marginLeft: 4,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    item: {
        alignItems: 'center',
    },
    time: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 4,
    },
    emoji: {
        fontSize: 24,
        marginBottom: 4,
    },
    temp: {
        fontSize: 16,
        fontWeight: '600',
        color: 'white',
    },
});
