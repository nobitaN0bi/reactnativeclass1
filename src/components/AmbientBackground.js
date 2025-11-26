import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AmbientBackground({ weatherCode, children }) {
    // Determine colors based on weather code
    const getGradientColors = (code) => {
        // Default/Night
        if (code === undefined || code === null) return ['#0f2027', '#203a43', '#2c5364'];

        // Clear/Sunny (0)
        if (code === 0) return ['#4DA0B0', '#D39D38'];

        // Cloudy (1-3)
        if (code >= 1 && code <= 3) return ['#485563', '#29323c'];

        // Fog (45-48)
        if (code >= 45 && code <= 48) return ['#3E5151', '#DECBA4'];

        // Rain (51-67)
        if (code >= 51 && code <= 67) return ['#203A43', '#2C5364'];

        // Snow (71-77)
        if (code >= 71 && code <= 77) return ['#83a4d4', '#b6fbff'];

        // Storm (80-99)
        if (code >= 80 && code <= 99) return ['#232526', '#414345'];

        return ['#0f2027', '#203a43', '#2c5364'];
    };

    return (
        <LinearGradient
            colors={getGradientColors(weatherCode)}
            style={styles.background}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            {children}
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
});
