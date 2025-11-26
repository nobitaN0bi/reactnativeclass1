import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';

export default function LoadingSpinner() {
    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="white" />
            <Text style={styles.text}>Loading weather...</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 32,
        alignItems: 'center',
    },
    text: {
        marginTop: 12,
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '500',
    },
});
