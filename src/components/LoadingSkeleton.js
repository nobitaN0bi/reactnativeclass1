import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import GlassCard from './GlassCard';

export default function LoadingSkeleton() {
    const pulseAnim = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1000,
                    easing: Easing.ease,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 0.3,
                    duration: 1000,
                    easing: Easing.ease,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    return (
        <View style={styles.container}>
            <GlassCard style={styles.card}>
                <View style={styles.content}>
                    {/* Sun/Icon Placeholder */}
                    <Animated.View style={[styles.circle, { opacity: pulseAnim }]} />

                    {/* Text Placeholders */}
                    <Animated.View style={[styles.bar, styles.barLarge, { opacity: pulseAnim }]} />
                    <Animated.View style={[styles.bar, styles.barMedium, { opacity: pulseAnim }]} />
                    <Animated.View style={[styles.bar, styles.barSmall, { opacity: pulseAnim }]} />
                </View>
            </GlassCard>

            <View style={styles.loadingTextContainer}>
                <Animated.View style={[styles.bar, styles.barText, { opacity: pulseAnim }]} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        alignItems: 'center',
    },
    card: {
        width: '100%',
        height: 300,
    },
    content: {
        alignItems: 'center',
        padding: 20,
    },
    circle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginBottom: 24,
    },
    bar: {
        height: 16,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 8,
        marginBottom: 12,
    },
    barLarge: {
        width: '60%',
        height: 24,
    },
    barMedium: {
        width: '40%',
        height: 48, // Temp placeholder
    },
    barSmall: {
        width: '30%',
    },
    loadingTextContainer: {
        marginTop: 20,
        width: '100%',
        alignItems: 'center',
    },
    barText: {
        width: '50%',
    }
});
