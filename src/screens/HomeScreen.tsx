import React from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGetPopularMoviesQuery } from '@store/api/tmdbApi';
import { getPosterUrl } from '@utils/imageHelper';
import { formatRating } from '@utils/formatters';
import i18n from '@i18n/index';
import type { Movie } from '@type/index';
import { useAppSelector } from '@store/hooks';
import LanguageSelector from '@components/LanguageSelector';

interface HomeScreenProps {
    navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    const { data, isLoading, error } = useGetPopularMoviesQuery(1);
    const currentLanguage = useAppSelector((state) => state.language.currentLanguage);

    const renderMovieCard = ({ item }: { item: Movie }) => (
        <TouchableOpacity
            style={styles.movieCard}
            onPress={() => navigation.navigate('MovieDetails', { movieId: item.id })}
        >
            <Image
                source={{ uri: getPosterUrl(item.poster_path) }}
                style={styles.poster}
            />
            <View style={styles.ratingBadge}>
                <Text style={styles.ratingText}>⭐ {formatRating(item.vote_average)}</Text>
            </View>
            <Text style={styles.movieTitle} numberOfLines={2}>
                {item.title}
            </Text>
            <Text style={styles.movieYear}>
                {item.release_date ? new Date(item.release_date).getFullYear() : 'N/A'}
            </Text>
        </TouchableOpacity>
    );

    if (isLoading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#3B82F6" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>{i18n.t('common.error')}</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container} key={currentLanguage}>
            <View style={styles.header}>
                <Text style={styles.greeting}>{i18n.t('home.welcomeBack')}</Text>
                <LanguageSelector />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{i18n.t('home.topMoviePicks')}</Text>
                <TouchableOpacity>
                    <Text style={styles.seeAll}>{i18n.t('home.seeAll')}</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={data?.results}
                renderItem={renderMovieCard}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                contentContainerStyle={styles.listContainer}
                columnWrapperStyle={styles.row}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    greeting: {
        fontSize: 14,
        color: '#9CA3AF',
    },
    section: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFF',
    },
    seeAll: {
        fontSize: 14,
        color: '#3B82F6',
    },
    listContainer: {
        paddingHorizontal: 16,
    },
    row: {
        justifyContent: 'space-between',
    },
    movieCard: {
        width: '31%',
        marginBottom: 20,
    },
    poster: {
        width: '100%',
        aspectRatio: 2 / 3,
        borderRadius: 8,
        backgroundColor: '#1F2937',
    },
    ratingBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        backgroundColor: 'rgba(0,0,0,0.7)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    ratingText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '600',
    },
    movieTitle: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '500',
        marginTop: 8,
    },
    movieYear: {
        color: '#9CA3AF',
        fontSize: 11,
        marginTop: 2,
    },
    errorText: {
        color: '#EF4444',
        fontSize: 16,
    },
});

export default HomeScreen;