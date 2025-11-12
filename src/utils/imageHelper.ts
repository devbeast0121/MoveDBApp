import { API_CONFIG, IMAGE_SIZES } from '@constants/index';

export const getImageUrl = (
    path: string | null,
    size: string = IMAGE_SIZES.POSTER_MEDIUM
): string => {
    if (!path) {
        return 'https://via.placeholder.com/500x750?text=No+Image';
    }
    return `${API_CONFIG.IMAGE_BASE_URL}/${size}${path}`;
};

export const getPosterUrl = (path: string | null): string => {
    return getImageUrl(path, IMAGE_SIZES.POSTER_MEDIUM);
};

export const getBackdropUrl = (path: string | null): string => {
    return getImageUrl(path, IMAGE_SIZES.BACKDROP_LARGE);
};