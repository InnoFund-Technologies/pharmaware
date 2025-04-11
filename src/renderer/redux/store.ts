import {Action, configureStore, ThunkAction} from '@reduxjs/toolkit';
import reducer from '@redux/rootReducer';
import {activityMiddleware} from "@redux/slices/authSlice";

const store = configureStore({
   reducer,
   middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
         serializableCheck: {
            // Ignore specific actions that might have serialization issues
            ignoredActions: [
               "drugs/fetchDrugs/fulfilled",
               "patients/fetchPatients/fulfilled",
               "drug/editDrug",
            ],
            // Ignore specific paths in the state that might contain non-serializable values
            ignoredPaths: ["drugs.drugs", "patients.patients"],
         },
      }).concat(activityMiddleware),
   devTools: process.env.NODE_ENV !== 'production',

});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;

// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

export type AppThunk<ReturnType = void> = ThunkAction<
   ReturnType,
   RootState,
   unknown,
   Action<string>
>;

export default store;