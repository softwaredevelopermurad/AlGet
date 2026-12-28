import { configureStore } from '@reduxjs/toolkit';
import { shopApi } from '../api/shopApi';
import auth from '../redux/authSlice';
import toast from '../redux/toastSlice';

export const store = configureStore({
  reducer: { [shopApi.reducerPath]: shopApi.reducer, auth, toast },
  middleware: (getDefault) => getDefault().concat(shopApi.middleware),
});