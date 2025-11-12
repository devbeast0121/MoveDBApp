import React, { useState } from 'react';
import {
    View,
    TextInput,
    TouchableOpacity,
    Text,
    StyleSheet,
} from 'react-native';
import {
    SafeAreaView,
} from 'react-native-safe-area-context';
import { useToast } from 'native-base';
import { useAppDispatch } from '@store/hooks';
import { setRequestToken, setSession } from '@store/slices/authSlice';
import {
    useCreateRequestTokenMutation,
    useValidateWithLoginMutation,
    useCreateSessionMutation,
} from '@store/api/tmdbApi';
import i18n from '@i18n/index';

const LoginScreen = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useAppDispatch();
    const toast = useToast();

    const [createRequestToken] = useCreateRequestTokenMutation();
    const [validateWithLogin] = useValidateWithLoginMutation();
    const [createSession] = useCreateSessionMutation();

    const handleLogin = async () => {
        try {
            const tokenResponse = await createRequestToken().unwrap();
            dispatch(setRequestToken(tokenResponse.request_token));

            await validateWithLogin({
                username,
                password,
                request_token: tokenResponse.request_token,
            }).unwrap();

            const sessionResponse = await createSession({
                request_token: tokenResponse.request_token,
            }).unwrap();

            dispatch(setSession(sessionResponse.session_id));

            toast.show({
                description: 'Login successful!',
                placement: 'top',
            });
        } catch (error) {
            toast.show({
                description: 'Login failed. Please check your credentials.',
                placement: 'top',
            });
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>{i18n.t('auth.welcome')}</Text>

                <TextInput
                    style={styles.input}
                    placeholder={i18n.t('auth.username')}
                    placeholderTextColor="#9CA3AF"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                />

                <TextInput
                    style={styles.input}
                    placeholder={i18n.t('auth.password')}
                    placeholderTextColor="#9CA3AF"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoCapitalize="none"
                />

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>{i18n.t('auth.login')}</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 32,
    },
    input: {
        backgroundColor: '#1F2937',
        borderRadius: 8,
        padding: 16,
        fontSize: 16,
        color: '#FFF',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#374151',
    },
    button: {
        backgroundColor: '#3B82F6',
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default LoginScreen;