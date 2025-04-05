import {
   Action,
   createAsyncThunk,
   createSlice,
   Dispatch,
   Middleware,
   MiddlewareAPI,
   ThunkDispatch
} from "@reduxjs/toolkit";
import {ISafeUser} from "@src/types";
import {AppThunk} from "@redux/store";
import {fetchDosages} from "@redux/slices/drugs/dosagesSlice";
import {fetchDrugs} from "@redux/slices/drugs/drugsSlice";
import {fetchPatients} from "@redux/slices/patients/patientsSlice";
import {fetchUsers} from "@redux/slices/userSlice";
import {fetchForms} from "@redux/slices/drugs/formsSlice";

interface AuthState {
   user?: ISafeUser | null;
   loading: boolean;
   error: string | null;
   lastActivity: number;
}

const initialState: AuthState = {
   user: {
      email: 'tchirume14@gamil.com',
      id: 1,
      createdAt: new Date().toDateString() as unknown as Date,
      roleId: 1,
      firstName: "Tatenda",
      lastName: "Chirume",
      updatedAt: new Date().toDateString() as unknown as Date,
      lastLogin: new Date().toDateString() as unknown as Date,
   },
   loading: false,
   error: null,
   lastActivity: Date.now(),
};

// Async Thunk for Signing In
export const signIn = createAsyncThunk(
   "auth/signIn",
   async (credentials: { email: string; password: string }, {rejectWithValue}) => {
      try {
         const response = await window.electron.auth("signIn", credentials);
         if ("user" in response) {
            return response.user;
         }
         return null;
      } catch (err) {
         const errorMessage = err instanceof Error ? err.message : "An error occurred";
         return rejectWithValue(errorMessage);
      }
   }
);

// Async Thunk for Refreshing Session
export const refreshSessionThunk = createAsyncThunk(
   "auth/refreshSession",
   async (_, {rejectWithValue}) => {
      try {
         const result = await window.electron.auth("refreshToken"); // Assume this API exists
         if ("user" in result && result.user) {
            return result.user;
         }
         throw new Error("No user data in refresh response");
      } catch (err) {
         const errorMessage = err instanceof Error ? err.message : "Failed to refresh session";
         return rejectWithValue(errorMessage);
      }
   }
);

const INACTIVITY_CHECK_THRESHOLD = 5 * 60 * 1000; // 5 minutes of inactivity before checking
const INACTIVITY_LOGOUT_THRESHOLD = 30 * 60 * 1000; // 30 minutes of inactivity before logout

const authSlice = createSlice({
   name: "auth",
   initialState,
   reducers: {
      signOut(state) {
         state.user = null;
         state.error = null;
         window.electron.auth("clearToken").then();
      },
      updateActivity(state) {
         state.lastActivity = Date.now();
      },
      refreshSession(state, action) {
         if (action.payload) {
            state.user = action.payload;
         }
      },
   },
   extraReducers: (builder) => {
      builder
         .addCase(signIn.pending, (state) => {
            state.loading = true;
            state.error = null;
         })
         .addCase(signIn.fulfilled, (state, action) => {
            state.user = action.payload;
            state.loading = false;
            state.lastActivity = Date.now();
         })
         .addCase(signIn.rejected, (state, action) => {
            state.error = action.payload as string;
            state.loading = false;
         })
         .addCase(refreshSessionThunk.fulfilled, (state, action) => {
            state.user = action.payload;
            state.error = null;
         })
         .addCase(refreshSessionThunk.rejected, (state, action) => {
            state.error = action.payload as string;
            state.user = null; // Logout on refresh failure
         });
   },
});

export const {signOut, updateActivity, refreshSession} = authSlice.actions;

export default authSlice.reducer;

// Check session validity
export const checkSession = (): AppThunk => async (dispatch, getState) => {
   const {auth} = getState();
   if (!auth.user) return;

   try {
      const result = await window.electron.auth("verifyToken");
      if ("user" in result && "valid" in result) {
         if (result.valid && result.user) {
            dispatch(refreshSession(result.user));
         } else {
            dispatch(signOut());
         }
      }
   } catch (error) {
      console.error("Session check failed:", error);
      dispatch(signOut());
   }
};

// Handle session check and refresh after inactivity
export const handleInactivity = (): AppThunk => (dispatch, getState) => {
   const {auth} = getState();
   if (!auth.user) return;

   const now = Date.now();
   const timeSinceLastActivity = now - auth.lastActivity;

   // Check session if inactive for more than the threshold
   if (timeSinceLastActivity >= INACTIVITY_CHECK_THRESHOLD) {
      dispatch(checkSession());
   }

   // Logout if inactive for too long
   if (timeSinceLastActivity >= INACTIVITY_LOGOUT_THRESHOLD) {
      console.log("Logging out due to prolonged inactivity");
      dispatch(signOut());
   }
};

// Middleware to handle activity and auto-refresh
export const activityMiddleware: Middleware = (store: MiddlewareAPI<Dispatch<any>>) => (next) => (action: unknown) => {
   const typedAction = action as Action;
   const state = store.getState().auth;

   if (typedAction.type !== "auth/updateActivity" && state.user) {
      const now = Date.now();
      const timeSinceLastActivity = now - state.lastActivity;

      // If user is active after a long inactivity, try to refresh the session
      if (timeSinceLastActivity >= INACTIVITY_CHECK_THRESHOLD) {
         store.dispatch(refreshSessionThunk());
      } else {
         store.dispatch(updateActivity());
      }
   }
   return next(action);
};

async function getSessionData(dispatch: ThunkDispatch<never, never, never>): Promise<string> {
   try {
      await Promise.all([dispatch(fetchUsers()), dispatch(fetchDosages()), dispatch(fetchDrugs()), dispatch(fetchForms()), dispatch(fetchPatients())]);
      return "Fetched session data";
   } catch (error) {
      console.error("Failed to fetch session data:", error);
      throw error;
   }
}

// Initialize session monitoring
export const initSessionMonitoring = (): AppThunk<() => void> => (dispatch) => {
   // Initial session check and data fetch
   dispatch(checkSession());
   getSessionData(dispatch).then(console.log);

   // Set up event listeners for user activity
   const activityEvents = ["keydown", "click", "scroll", "touchstart"];
   const activityHandler = () => {
      dispatch(handleInactivity()); // Check inactivity on each activity
   };

   activityEvents.forEach((event) => {
      window.addEventListener(event, activityHandler, {passive: true});
   });

   // Cleanup function
   return () => {
      activityEvents.forEach((event) => {
         window.removeEventListener(event, activityHandler);
      });
   };
};