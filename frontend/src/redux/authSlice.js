import { createSlice, isAnyOf, isRejectedWithValue } from '@reduxjs/toolkit';
import { shopApi } from '../api/shopApi';

const { me, login, register, logout } = shopApi.endpoints;

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, ready: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(isAnyOf(me.matchFulfilled, login.matchFulfilled, register.matchFulfilled), (s, a) => { s.user = a.payload; s.ready = true; })
      .addMatcher(logout.matchFulfilled, (s) => { s.user = null; })
      .addMatcher((a) => isRejectedWithValue(a) && a.payload?.status === 401, (s) => { s.user = null; })
      .addMatcher(me.matchRejected, (s) => { s.ready = true; });
  },
});

export default authSlice.reducer;