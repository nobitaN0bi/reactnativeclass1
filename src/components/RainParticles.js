import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const RAIN_DROPS = 30;

export default function RainParticles({ weatherCode }) {
    // Only show for rain (51-67) or storm (80-99)
    const isRaining = (weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 99);

    if (!isRaining) return null;

    return (
        <View style={styles.container} pointerEvents="none">
            {Array.from({ length: RAIN_DROPS }).map((_, index) => (
                <RainDrop key={index} index={index} />
            ))}
        </View>
    );
}

function RainDrop({ index }) {
    const dropAnim = useRef(new Animated.Value(0)).current;
    const randomX = Math.random() * width;
    const randomDelay = Math.random() * 2000;
    const randomDuration = 800 + Math.random() * 800;

    useEffect(() => {
        Animated.loop(
            Animated.timing(dropAnim, {
                toValue: 1,
                duration: randomDuration,
                delay: randomDelay,
                useNativeDriver: true,
            })
        ).start();
    }, []);

    const translateY = dropAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-50, height + 50],
    });

    return (
        <Animated.View
            style={[
                styles.drop,
                {
                    left: randomX,
                    transform: [{ translateY }],
                    opacity: 0.6,
                },
            ]}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 10,
    },
    drop: {
        position: 'absolute',
        top: 0,
        width: 2,
        height: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: 1,
    },
});
