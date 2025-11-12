import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_CONFIG } from '@constants/index';
import type { Movie, MovieDetails, AuthResponse, SessionResponse } from '@type/index';

interface PopularMoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

interface SearchMoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export const tmdbApi = createApi({
    reducerPath: 'tmdbApi',
    baseQuery: fetchBaseQuery({
        baseUrl: API_CONFIG.BASE_URL,
        prepareHeaders: (headers) => {
            headers.set('Authorization', `Bearer ${API_CONFIG.API_KEY}`);
            headers.set('Content-Type', 'application/json');
            return headers;
        },
    }),
    endpoints: (builder) => ({
        getPopularMovies: builder.query<PopularMoviesResponse, number>({
            query: (page = 1) => `/movie/popular?page=${page}`,
        }),
        getMovieDetails: builder.query<MovieDetails, number>({
            query: (movieId) => `/movie/${movieId}`,
        }),
        searchMovies: builder.query<SearchMoviesResponse, { query: string; page: number }>({
            query: ({ query, page = 1 }) => `/search/movie?query=${query}&page=${page}`,
        }),
        createRequestToken: builder.mutation<AuthResponse, void>({
            query: () => ({
                url: '/authentication/token/new',
                method: 'GET',
            }),
        }),
        validateWithLogin: builder.mutation<AuthResponse, { username: string; password: string; request_token: string }>({
            query: (credentials) => ({
                url: '/authentication/token/validate_with_login',
                method: 'POST',
                body: credentials,
            }),
        }),
        createSession: builder.mutation<SessionResponse, { request_token: string }>({
            query: (body) => ({
                url: '/authentication/session/new',
                method: 'POST',
                body,
            }),
        }),
    }),
});

export const {
    useGetPopularMoviesQuery,
    useGetMovieDetailsQuery,
    useSearchMoviesQuery,
    useCreateRequestTokenMutation,
    useValidateWithLoginMutation,
    useCreateSessionMutation,
} = tmdbApi;