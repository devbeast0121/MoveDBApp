import React from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGetMovieDetailsQuery, useGetMovieCreditsQuery } from '@store/api/tmdbApi';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { addFavorite, removeFavorite } from '@store/slices/favoritesSlice';
import { getBackdropUrl, getPosterUrl } from '@utils/imageHelper';
import { formatDate, formatRating, formatRuntime } from '@utils/formatters';
import i18n from '@i18n/index';
import type { Cast } from '@type/index';

interface MovieDetailsScreenProps {
    route: any;
    navigation: any;
}

const MovieDetailsScreen: React.FC<MovieDetailsScreenProps> = ({ route, navigation }) => {
    const { movieId } = route.params;
    const { data: movie, isLoading, error } = useGetMovieDetailsQuery(movieId);
    const { data: credits } = useGetMovieCreditsQuery(movieId);
    const dispatch = useAppDispatch();
    const favorites = useAppSelector((state) => state.favorites.favorites);
    const currentLanguage = useAppSelector((state) => state.language.currentLanguage);

    const isFavorite = favorites.some((fav) => fav.id === movieId);

    const handleToggleFavorite = () => {
        if (movie) {
            if (isFavorite) {
                dispatch(removeFavorite(movie.id));
            } else {
                dispatch(addFavorite(movie));
            }
        }
    };

    const director = credits?.crew.find((person) => person.job === 'Director');
    const writers = credits?.crew.filter((person) => person.job === 'Writer' || person.job === 'Screenplay').slice(0, 2);

    const renderCastItem = ({ item }: { item: Cast }) => (
        <View style={styles.castItem}>
            <Image
                source={{ uri: item.profile_path ? `https://image.tmdb.org/t/p/w185${item.profile_path}` : 'https://via.placeholder.com/185x278?text=No+Image' }}
                style={styles.castImage}
            />
            <Text style={styles.castName} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.castCharacter} numberOfLines={1}>{item.character}</Text>
        </View>
    );

    if (isLoading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#3B82F6" />
            </View>
        );
    }

    if (error || !movie) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>{i18n.t('common.error')}</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container} key={currentLanguage}>
            <ScrollView>
                <View style={styles.backdropContainer}>
                    <Image
                        source={{ uri: getBackdropUrl(movie.backdrop_path) }}
                        style={styles.backdrop}
                    />
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backButtonText}>←</Text>
                    </TouchableOpacity>

                    <View style={styles.posterContainer}>
                        <Image
                            source={{ uri: getPosterUrl(movie.poster_path) }}
                            style={styles.poster}
                        />
                    </View>
                </View>

                <View style={styles.content}>
                    <View style={styles.genreContainer}>
                        {movie.genres.map((genre) => (
                            <View key={genre.id} style={styles.genreBadge}>
                                <Text style={styles.genreText}>{genre.name}</Text>
                            </View>
                        ))}
                    </View>

                    <Text style={styles.title}>{movie.title}</Text>

                    {movie.tagline ? (
                        <Text style={styles.tagline}>{movie.tagline}</Text>
                    ) : null}

                    <View style={styles.metaContainer}>
                        <Text style={styles.metaText}>PG-13</Text>
                        <Text style={styles.metaText}>•</Text>
                        <Text style={styles.metaText}>{new Date(movie.release_date).getFullYear()}</Text>
                        <Text style={styles.metaText}>•</Text>
                        <Text style={styles.metaText}>{formatRuntime(movie.runtime)}</Text>
                    </View>

                    <TouchableOpacity
                        style={[styles.watchlistButton, isFavorite && styles.watchlistButtonActive]}
                        onPress={handleToggleFavorite}
                    >
                        <Text style={styles.watchlistButtonText}>
                            {isFavorite ? i18n.t('details.inWatchlist') : i18n.t('details.addToWatchlist')}
                        </Text>
                    </TouchableOpacity>

                    <View style={styles.ratingsContainer}>
                        <View style={styles.ratingBox}>
                            <Text style={styles.ratingLabel}>{i18n.t('details.overallRating')}</Text>
                            <View style={styles.ratingStars}>
                                <Text style={styles.ratingValue}>{formatRating(movie.vote_average)}</Text>
                                <Text style={styles.ratingMax}>/10</Text>
                            </View>
                            <Text style={styles.ratingCount}>{movie.vote_count.toLocaleString()}</Text>
                        </View>

                        <View style={styles.ratingBox}>
                            <Text style={styles.ratingLabel}>{i18n.t('details.yourRating')}</Text>
                            <Text style={styles.ratingValue}>0.0</Text>
                        </View>
                    </View>

                    <Text style={styles.sectionTitle}>Overview</Text>
                    <Text style={styles.overview}>{movie.overview}</Text>

                    {/* Cast Section */}
                    {credits && credits.cast.length > 0 && (
                        <>
                            <View style={styles.sectionHeader}>
                                <Text style={styles.sectionTitle}>{i18n.t('details.cast')}</Text>
                            </View>
                            <FlatList
                                data={credits.cast.slice(0, 10)}
                                renderItem={renderCastItem}
                                keyExtractor={(item) => item.id.toString()}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.castList}
                            />
                        </>
                    )}

                    {/* Director & Writer */}
                    {director && (
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>{i18n.t('details.director')}</Text>
                            <Text style={styles.infoValue}>{director.name}</Text>
                        </View>
                    )}

                    {writers && writers.length > 0 && (
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>{i18n.t('details.writer')}</Text>
                            <Text style={styles.infoValue}>{writers.map(w => w.name).join(', ')}</Text>
                        </View>
                    )}

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Status</Text>
                        <Text style={styles.infoValue}>{movie.status}</Text>
                    </View>

                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Release Date</Text>
                        <Text style={styles.infoValue}>{formatDate(movie.release_date)}</Text>
                    </View>
                </View>
            </ScrollView>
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
    backdropContainer: {
        position: 'relative',
        height: 250,
    },
    backdrop: {
        width: '100%',
        height: '100%',
    },
    backButton: {
        position: 'absolute',
        top: 16,
        left: 16,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backButtonText: {
        color: '#FFF',
        fontSize: 24,
        lineHeight: 24,
        textAlign: 'center',
        marginTop: -10,
    },
    posterContainer: {
        position: 'absolute',
        bottom: -60,
        left: 20,
    },
    poster: {
        width: 120,
        height: 180,
        borderRadius: 8,
        borderWidth: 3,
        borderColor: '#000',
    },
    content: {
        padding: 20,
        paddingTop: 70,
    },
    genreContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
    },
    genreBadge: {
        backgroundColor: '#1F2937',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        marginRight: 8,
        marginBottom: 8,
    },
    genreText: {
        color: '#9CA3AF',
        fontSize: 12,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 8,
    },
    tagline: {
        fontSize: 14,
        color: '#9CA3AF',
        fontStyle: 'italic',
        marginBottom: 12,
    },
    metaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    metaText: {
        color: '#9CA3AF',
        fontSize: 14,
        marginRight: 8,
    },
    watchlistButton: {
        backgroundColor: '#3B82F6',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20,
    },
    watchlistButtonActive: {
        backgroundColor: '#10B981',
    },
    watchlistButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
    ratingsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#1F2937',
        borderRadius: 8,
        padding: 20,
        marginBottom: 24,
    },
    ratingBox: {
        alignItems: 'center',
    },
    ratingLabel: {
        color: '#9CA3AF',
        fontSize: 12,
        marginBottom: 8,
    },
    ratingStars: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    ratingValue: {
        color: '#FFF',
        fontSize: 32,
        fontWeight: 'bold',
    },
    ratingMax: {
        color: '#9CA3AF',
        fontSize: 16,
    },
    ratingCount: {
        color: '#9CA3AF',
        fontSize: 12,
        marginTop: 4,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    overview: {
        color: '#D1D5DB',
        fontSize: 14,
        lineHeight: 22,
        marginBottom: 24,
    },
    castList: {
        paddingBottom: 24,
    },
    castItem: {
        width: 100,
        marginRight: 12,
    },
    castImage: {
        width: 100,
        height: 150,
        borderRadius: 8,
        backgroundColor: '#1F2937',
        marginBottom: 8,
    },
    castName: {
        color: '#FFF',
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 2,
    },
    castCharacter: {
        color: '#9CA3AF',
        fontSize: 12,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#1F2937',
    },
    infoLabel: {
        color: '#9CA3AF',
        fontSize: 14,
    },
    infoValue: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: '500',
        flex: 1,
        textAlign: 'right',
    },
    errorText: {
        color: '#EF4444',
        fontSize: 16,
    },
});

export default MovieDetailsScreen;