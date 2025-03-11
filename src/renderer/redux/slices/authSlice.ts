import {Action, createAsyncThunk, createSlice, Middleware} from "@reduxjs/toolkit";
import {ISafeUser} from "@src/types";
import {AppThunk} from "@redux/store";

interface AuthState {
   user?: ISafeUser | null;
   loading: boolean;
   error: string | null;
}

const initialState: AuthState = {
   user: {
      email: 'tchirume14@gamil.com',
      id: '1244',
      createdAt: new Date().toDateString() as unknown as Date,
      roleId: 'fas-fld93',
      firstName: "Tatenda",
      lastName: "Chirume",
      updatedAt: new Date().toDateString() as unknown as Date,
      lastLogin: new Date().toDateString() as unknown as Date,
   },
   loading: false,
   error: null,
};

// Async Thunk for Signing In
export const signIn = createAsyncThunk(
   "auth/signIn",
   async (
      credentials: { email: string; password: string },
      {rejectWithValue}
   ) => {
      try {
         const response = await window.electron.auth('signIn', credentials)

         if ('user' in response) {
            return response.user;
         }
         return null
      } catch (err) {
         const errorMessage =
            err instanceof Error ? err.message : "An error occurred";
         return rejectWithValue(errorMessage);
      }
   }
);

// Constants for session management
const TOKEN_CHECK_INTERVAL = 60 * 1000; // Check token validity every minute
const INACTIVITY_TIMEOUT = 30 * 60 * 1000; // Log out after 30 minutes of inactivity


const authSlice = createSlice({
   name: "auth",
   initialState: {
      ...initialState,
      lastActivity: Date.now(), // Track last activity timestamp
   },
   reducers: {
      signOut(state) {
         state.user = null;
         state.error = null;
         // Clear the token from cookies when signing out
         window.electron.auth('clearToken').then()
      },
      resetErrors(state) {
         state.error = null;
      },
      // Add a new action to update the last activity timestamp
      updateActivity(state) {
         state.lastActivity = Date.now();
      },
      // Add a new action to refresh the user session
      refreshSession(state, action) {
         if (action.payload) {
            state.user = action.payload;
         }
      },
   },
   extraReducers: (builder) => {
      builder
         // Handle the `pending` state of the `signIn` thunk
         .addCase(signIn.pending, (state) => {
            state.loading = true;
            state.error = null;
         })
         // Handle the `fulfilled` state of the `signIn` thunk
         .addCase(signIn.fulfilled, (state, action) => {
            state.user = action.payload;
            state.loading = false;
         })
         // Handle the `rejected` state of the `signIn` thunk
         .addCase(signIn.rejected, (state, action) => {
            state.error = action.payload as string;
            state.loading = false;
         });
   },
});

export const {signOut, resetErrors, updateActivity, refreshSession} = authSlice.actions;

export default authSlice.reducer;

export const checkSession = (): AppThunk => async (dispatch, getState) => {
   try {
      // Skip if user is not logged in
      if (!getState().auth.user) return;


      // Verify token validity from dashboard process
      const result = await window.electron.auth('verifyToken')

      if ('user' in result && 'valid' in result) {
         if (result.valid && result.user) {
            // Token is valid, update user data if needed
            dispatch(refreshSession(result.user));
         } else {
            // Token is invalid or expired, log out
            dispatch(signOut());
         }
      }
   } catch (error) {
      console.error("Session check failed:", error);
      dispatch(signOut());
   }
};

// Check for inactivity and log out if needed
export const checkInactivity = (): AppThunk => (dispatch, getState) => {
   const {auth} = getState();
   // Skip if user is not logged in
   if (!auth.user) return;

   const now = Date.now();
   const lastActivity = auth.lastActivity || now;

   // Log out if inactive for too long
   if (now - lastActivity > INACTIVITY_TIMEOUT) {
      console.log("Logging out due to inactivity");
      dispatch(signOut());
   }
};

// Create an activity tracker middleware
export const activityMiddleware: Middleware = (store) => (next) => (action: unknown) => {
   // Use type assertion or type guard to safely access the action properties
   const typedAction = action as Action;

   // Update activity timestamp for all actions except the activity update itself
   if (typedAction.type !== 'auth/updateActivity' && store.getState().auth.user) {
      store.dispatch(updateActivity());
   }
   return next(action);
};

// Function to initialize session monitoring
// Modify your initSessionMonitoring function to specify the return type
export const initSessionMonitoring = (): AppThunk<() => void> => (dispatch) => {
   // Check for existing token on startup
   dispatch(checkSession());

   // Set up periodic token check
   const tokenCheckInterval = setInterval(() => {
      dispatch(checkSession());
   }, TOKEN_CHECK_INTERVAL);

   // Set up inactivity check
   const inactivityCheckInterval = setInterval(() => {
      dispatch(checkInactivity());
   }, 60 * 1000); // Check every minute

   // Set up event listeners for user activity
   const activityEvents = ['keydown', 'click', 'scroll', 'touchstart'];

   const activityHandler = () => {
      dispatch(updateActivity());
   };

   activityEvents.forEach(event => {
      window.addEventListener(event, activityHandler, {passive: true});
   });

   // Return a cleanup function
   return () => {
      clearInterval(tokenCheckInterval);
      clearInterval(inactivityCheckInterval);
      activityEvents.forEach(event => {
         window.removeEventListener(event, activityHandler);
      });
   };
};