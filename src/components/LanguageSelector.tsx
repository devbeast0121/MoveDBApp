import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { setLanguage } from '@store/slices/languageSlice';

const LanguageSelector = () => {
    const dispatch = useAppDispatch();
    const currentLang = useAppSelector((state) => state.language.currentLanguage);

    const toggleLanguage = () => {
        const newLang = currentLang === 'en' ? 'hi' : 'en';
        dispatch(setLanguage(newLang));
    };

    return (
        <TouchableOpacity style={styles.button} onPress={toggleLanguage}>
            <Text style={styles.text}>{currentLang.toUpperCase()}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#1F2937',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    text: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default LanguageSelector;