import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

interface ToastProps {
    message: string;
    type: 'success' | 'error';
    onHide: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onHide }) => {
    const opacity = new Animated.Value(0);

    useEffect(() => {
        Animated.sequence([
            Animated.timing(opacity, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.delay(1000),
            Animated.timing(opacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start(() => {
            onHide();
        });
    }, []);

    return (
        <Animated.View
            style={[
                styles.container,
                type === 'success' ? styles.success : styles.error,
                { opacity },
            ]}
        >
            <Text style={styles.icon}>{type === 'success' ? '✓' : '✕'}</Text>
            <Text style={styles.message}>{message}</Text>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 60,
        left: 20,
        right: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        zIndex: 9999,
    },
    success: {
        backgroundColor: '#10B981',
    },
    error: {
        backgroundColor: '#EF4444',
    },
    icon: {
        fontSize: 20,
        color: '#FFF',
        fontWeight: 'bold',
        marginRight: 12,
    },
    message: {
        fontSize: 15,
        color: '#FFF',
        fontWeight: '600',
        flex: 1,
    },
});

export default Toast;