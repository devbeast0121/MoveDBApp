import Config from 'react-native-config';

export const API_CONFIG = {
    BASE_URL: Config.TMDB_BASE_URL || 'https://api.themoviedb.org/3',
    API_KEY: Config.TMDB_API_KEY || '',
    IMAGE_BASE_URL: Config.TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p',
};

export const IMAGE_SIZES = {
    POSTER_SMALL: 'w185',
    POSTER_MEDIUM: 'w342',
    POSTER_LARGE: 'w500',
    BACKDROP_SMALL: 'w300',
    BACKDROP_LARGE: 'w780',
};