import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';

// Import other slices (these will be created later)
// import taskSlice from './slices/taskSlice';
// import userSlice from './slices/userSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    // tasks: taskSlice,
    // user: userSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
