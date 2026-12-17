import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  id?: number;
  name: string;
  email: string;
  organization?: string;
  plan?: string;
}

export interface AuthState {
  isLoggedIn: boolean;
  user: AuthUser | null;
  token: string | null;
}

const initialState: AuthState = {
  isLoggedIn: false,
  user: null,
  token: null,
};

export interface CredentialsPayload {
  token: string;
  user: AuthUser;
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<CredentialsPayload>) {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    logout(state) {
      state.isLoggedIn = false;
      state.user = null;
      state.token = null;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
