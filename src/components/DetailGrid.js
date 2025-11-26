import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function DetailGrid({ data }) {
    const formatTime = (isoString) => {
        if (!isoString) return '--:--';
        const date = new Date(isoString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const items = [
        { label: 'Humidity', value: `${data.humidity}%`, icon: 'droplet' },
        { label: 'UV Index', value: data.uvIndex, icon: 'sun' },
        { label: 'Wind', value: `${data.windSpeed} km/h`, icon: 'wind' },
        { label: 'Sunrise', value: formatTime(data.sunrise), icon: 'sunrise' },
    ];

    return (
        <View style={styles.grid}>
            {items.map((item, index) => (
                <View key={index} style={styles.item}>
                    <Feather name={item.icon} size={20} color="rgba(255,255,255,0.7)" />
                    <Text style={styles.value}>{item.value}</Text>
                    <Text style={styles.label}>{item.label}</Text>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 24,
        width: '100%',
        paddingHorizontal: 8,
    },
    item: {
        width: '48%',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    value: {
        fontSize: 18,
        fontWeight: '700',
        color: 'white',
        marginTop: 8,
    },
    label: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.6)',
        marginTop: 2,
    },
});
