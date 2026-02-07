import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  session: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthSession: (state, action) => {
      state.session = action.payload;
    },
    logout: (state) => {
      state.session = null;
    }
  }
});

export const { setAuthSession, logout } = authSlice.actions;

export default authSlice.reducer;
