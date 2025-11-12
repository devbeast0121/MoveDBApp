import React, { useState } from 'react';
import {
    View,
    TextInput,
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch } from '@store/hooks';
import { setRequestToken, setSession } from '@store/slices/authSlice';
import {
    useCreateRequestTokenMutation,
    useValidateWithLoginMutation,
    useCreateSessionMutation,
} from '@store/api/tmdbApi';
import i18n from '@i18n/index';
import Toast from '@components/Toast';

const LoginScreen = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
    const dispatch = useAppDispatch();

    const [createRequestToken] = useCreateRequestTokenMutation();
    const [validateWithLogin] = useValidateWithLoginMutation();
    const [createSession] = useCreateSessionMutation();

    const handleLogin = async () => {
        setIsLoading(true);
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

            setToast({ message: 'Login successful!', type: 'success' });

            setTimeout(() => {
                dispatch(setSession(sessionResponse.session_id));
            }, 1300);
        } catch (error) {
            setToast({ message: 'Login failed. Check credentials.', type: 'error' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onHide={() => setToast(null)}
                />
            )}
            <View style={styles.content}>
                <Text style={styles.title}>{i18n.t('auth.welcome')}</Text>

                <TextInput
                    style={styles.input}
                    placeholder={i18n.t('auth.username')}
                    placeholderTextColor="#9CA3AF"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    editable={!isLoading}
                />

                <TextInput
                    style={styles.input}
                    placeholder={i18n.t('auth.password')}
                    placeholderTextColor="#9CA3AF"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoCapitalize="none"
                    editable={!isLoading}
                />

                <TouchableOpacity
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    onPress={handleLogin}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.buttonText}>{i18n.t('auth.login')}</Text>
                    )}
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
    buttonDisabled: {
        backgroundColor: '#1E40AF',
        opacity: 0.7,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default LoginScreen;