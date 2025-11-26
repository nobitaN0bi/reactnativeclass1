import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import GlassCard from './GlassCard';

export default function ErrorScreen({ error, onRetry, onSuggestionPress }) {
    const suggestions = [
        { city: 'San Francisco', flag: '🇺🇸' },
        { city: 'London', flag: '🇬🇧' },
        { city: 'Tokyo', flag: '🇯🇵' }
    ];

    return (
        <GlassCard style={styles.container}>
            <Text style={styles.errorIcon}>✕</Text>
            <Text style={styles.title}>Hmm, we couldn't find '{error}'</Text>
            <Text style={styles.subtitle}>Try searching for a real city</Text>

            <View style={styles.suggestionsContainer}>
                <Text style={styles.suggestionsTitle}>Did you mean:</Text>
                {suggestions.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.suggestionPill}
                        onPress={() => onSuggestionPress(item.city)}
                    >
                        <Text style={styles.suggestionText}>
                            {item.flag} {item.city}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.proTip}>Pro tip: Try 'NYC' or 'SF' for shortcuts</Text>

            <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
                <Text style={styles.retryText}>Search Another City</Text>
            </TouchableOpacity>
        </GlassCard>
    );
}

const styles = StyleSheet.create({
    container: {
        margin: 16,
        backgroundColor: 'rgba(254, 226, 226, 0.15)', // Subtle red tint
        borderColor: 'rgba(239, 68, 68, 0.3)',
    },
    errorIcon: {
        fontSize: 60,
        color: '#FCA5A5', // Lighter red for dark mode
        marginBottom: 16,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: 'white',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 24,
    },
    suggestionsContainer: {
        width: '100%',
        marginBottom: 16,
    },
    suggestionsTitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: 12,
        textAlign: 'center',
    },
    suggestionPill: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 20,
        marginBottom: 8,
        alignSelf: 'center',
        width: '80%',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    suggestionText: {
        fontSize: 15,
        color: 'white',
        textAlign: 'center',
        fontWeight: '600',
    },
    proTip: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.6)',
        fontStyle: 'italic',
        marginBottom: 24,
    },
    retryButton: {
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.4)',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 100,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    retryText: {
        fontSize: 16,
        color: 'white',
        fontWeight: '600',
    },
});
