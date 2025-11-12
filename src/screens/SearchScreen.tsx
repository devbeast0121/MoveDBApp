// src/screens/SearchScreen.tsx
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSearchMoviesQuery } from '@store/api/tmdbApi';
import { getPosterUrl } from '@utils/imageHelper';
import { formatRating } from '@utils/formatters';
import i18n from '@i18n/index';
import type { Movie } from '@type/index';
import { useAppSelector } from '@store/hooks';

interface SearchScreenProps {
    navigation: any;
}

const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const currentLanguage = useAppSelector((state) => state.language.currentLanguage);

    const { data, isLoading, isFetching } = useSearchMoviesQuery(
        { query: debouncedQuery, page: 1 },
        { skip: debouncedQuery.length < 2 }
    );

    const handleSearch = (text: string) => {
        setSearchQuery(text);
        const timer = setTimeout(() => {
            setDebouncedQuery(text);
        }, 500);
        return () => clearTimeout(timer);
    };

    const renderMovieItem = ({ item }: { item: Movie }) => (
        <TouchableOpacity
            style={styles.movieItem}
            onPress={() => navigation.navigate('MovieDetails', { movieId: item.id })}
        >
            <Image
                source={{ uri: getPosterUrl(item.poster_path) }}
                style={styles.poster}
            />
            <View style={styles.movieInfo}>
                <Text style={styles.movieTitle} numberOfLines={2}>
                    {item.title}
                </Text>
                <View style={styles.metaRow}>
                    <Text style={styles.metaText}>
                        {item.release_date ? new Date(item.release_date).getFullYear() : 'N/A'}
                    </Text>
                    <View style={styles.ratingContainer}>
                        <Text style={styles.ratingText}>⭐ {formatRating(item.vote_average)}</Text>
                    </View>
                </View>
                <Text style={styles.overview} numberOfLines={3}>
                    {item.overview}
                </Text>
            </View>
            <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} key={currentLanguage}>
            <View style={styles.header}>
                <Text style={styles.title}>{i18n.t('search.title')}</Text>
            </View>

            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder={i18n.t('search.placeholder')}
                    placeholderTextColor="#9CA3AF"
                    value={searchQuery}
                    onChangeText={handleSearch}
                    autoCapitalize="none"
                />
            </View>

            {searchQuery.length > 0 && (
                <Text style={styles.previousSearch}>{i18n.t('search.previousSearch')}</Text>
            )}

            {isLoading || isFetching ? (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color="#3B82F6" />
                </View>
            ) : (
                <FlatList
                    data={data?.results || []}
                    renderItem={renderMovieItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContainer}
                    ListEmptyComponent={
                        debouncedQuery.length >= 2 ? (
                            <View style={styles.emptyContainer}>
                                <Text style={styles.emptyText}>No movies found</Text>
                            </View>
                        ) : null
                    }
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
    },
    searchContainer: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    searchInput: {
        backgroundColor: '#1F2937',
        borderRadius: 8,
        padding: 16,
        fontSize: 16,
        color: '#FFF',
        borderWidth: 1,
        borderColor: '#374151',
    },
    previousSearch: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        fontSize: 14,
        color: '#9CA3AF',
    },
    listContainer: {
        paddingHorizontal: 20,
    },
    movieItem: {
        flexDirection: 'row',
        marginBottom: 16,
        backgroundColor: '#1F2937',
        borderRadius: 8,
        padding: 12,
    },
    poster: {
        width: 80,
        height: 120,
        borderRadius: 6,
        backgroundColor: '#374151',
    },
    movieInfo: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
    },
    movieTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFF',
        marginBottom: 4,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    metaText: {
        fontSize: 13,
        color: '#9CA3AF',
        marginRight: 12,
    },
    ratingContainer: {
        backgroundColor: '#374151',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    ratingText: {
        fontSize: 12,
        color: '#FFF',
    },
    overview: {
        fontSize: 13,
        color: '#9CA3AF',
        lineHeight: 18,
    },
    addButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#3B82F6',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
    },
    addButtonText: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: '600',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        paddingTop: 60,
        alignItems: 'center',
    },
    emptyText: {
        color: '#9CA3AF',
        fontSize: 16,
    },
});

export default SearchScreen;