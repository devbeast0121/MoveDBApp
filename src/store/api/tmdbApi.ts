import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Movie, MovieDetails, Credits, AuthResponse, SessionResponse } from '@type/index';

const TMDB_API_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1OTdiNTIxMjM3M2FlYjZiZjNmMDEzMjg4OTllZGUwYSIsIm5iZiI6MTc2Mjg1MjI4Mi41NjA5OTk5LCJzdWIiOiI2OTEyZmRiYWM5MWZjMDUzYWRkZDI4MDAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.UzSYOH93UwJidexeps9BmdyJUEwy366Ub9z9v6e1--s';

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
        baseUrl: 'https://api.themoviedb.org/3',
        prepareHeaders: (headers) => {
            headers.set('Authorization', `Bearer ${TMDB_API_TOKEN}`);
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
        getMovieCredits: builder.query<Credits, number>({
            query: (movieId) => `/movie/${movieId}/credits`,
        }),
        searchMovies: builder.query<SearchMoviesResponse, { query: string; page: number }>({
            query: ({ query, page = 1 }) => `/search/movie?query=${encodeURIComponent(query)}&page=${page}`,
        }),
        createRequestToken: builder.mutation<AuthResponse, void>({
            query: () => '/authentication/token/new',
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
    useGetMovieCreditsQuery,
    useSearchMoviesQuery,
    useCreateRequestTokenMutation,
    useValidateWithLoginMutation,
    useCreateSessionMutation,
} = tmdbApi;