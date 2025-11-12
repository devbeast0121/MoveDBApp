import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
    isAuthenticated: boolean;
    sessionId: string | null;
    requestToken: string | null;
}

const initialState: AuthState = {
    isAuthenticated: false,
    sessionId: null,
    requestToken: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setRequestToken: (state, action: PayloadAction<string>) => {
            state.requestToken = action.payload;
        },
        setSession: (state, action: PayloadAction<string>) => {
            state.sessionId = action.payload;
            state.isAuthenticated = true;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.sessionId = null;
            state.requestToken = null;
        },
    },
});

export const { setRequestToken, setSession, logout } = authSlice.actions;
export default authSlice.reducer;