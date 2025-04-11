import {Action, createAsyncThunk, createSlice, Middleware, MiddlewareAPI, ThunkDispatch,} from "@reduxjs/toolkit";
import {ISafeUser} from "@src/types";
import {AppDispatch, AppThunk, RootState} from "@redux/store";
import {fetchDosages} from "@redux/slices/drugs/dosagesSlice";
import {fetchDrugs} from "@redux/slices/drugs/drugsSlice";
import {fetchPatients} from "@redux/slices/patients/patientsSlice";
import {fetchUsers} from "@redux/slices/userSlice";
import {fetchForms} from "@redux/slices/drugs/formsSlice";

// Define Electron IPC response types
interface AuthResponse {
   user?: ISafeUser;
   error?: string;
   valid?: boolean; // For verify-token
}

interface AuthState {
   user: ISafeUser | null;
   loading: boolean;
   error: { message: string } | null; // Simplified error type
   lastActivity: number;
   lastCheckTime: number,
   monitoring: boolean; // Flag to track if monitoring is active
   sessionInitialized: boolean; // Flag to track if session data was fetched
}

const initialState: AuthState = {
   user: null,
   loading: false,
   error: null,
   lastActivity: Date.now(),
   lastCheckTime: 0,
   monitoring: false,
   sessionInitialized: false,
};

// Sign-in thunk
export const signIn = createAsyncThunk<ISafeUser, { email: string; password: string }, {
   rejectValue: { message: string },
   dispatch: AppDispatch
}>(
   "auth/sign-in",
   async (credentials, {rejectWithValue, dispatch}) => {
      try {
         const response = (await window.electron.auth("sign-in", credentials)) as AuthResponse;
         if ("user" in response && response.user) {
            // console.log("Sign-in successful, initializing session data");

            // Dispatch session initialization after successful login
            // Use setTimeout to ensure this runs after the signIn thunk completes
            setTimeout(() => {
               dispatch(initializeSession());
            }, 0);

            return response.user;
         }
         return rejectWithValue({message: response.error || "Sign-in failed"});
      } catch (error) {
         console.error("Sign-in failed with error:", error);
         return rejectWithValue({message: error instanceof Error ? error.message : "Unknown sign-in error"});
      }
   }
);

// Initialize session data after login
export const initializeSession = createAsyncThunk(
   "auth/initializeSession",
   async (_, {dispatch}) => {
      // console.log("Initializing session data after login");

      const verifyResult = await window.electron.auth("verify-token") as AuthResponse;
      if (!verifyResult || !verifyResult.valid) {
         throw new Error("Token validation failed during session initialization");
      }

      // Fetch all required data
      await getSessionData(dispatch);

      // Start activity monitoring
      dispatch(startMonitoring());

      return true;

   }
);

// Refresh session thunk
export const refreshSessionThunk = createAsyncThunk<ISafeUser, void, { rejectValue: { message: string } }>(
   "auth/refreshSession",
   async (_, {rejectWithValue}) => {
      try {
         const result = (await window.electron.auth("refresh-token")) as AuthResponse;
         if ("user" in result && result.user) {
            return result.user;
         }
         return rejectWithValue({message: result.error || "Failed to refresh session"});
      } catch (error) {
         console.error("Session refresh failed:", error);
         return rejectWithValue({message: error instanceof Error ? error.message : "Unknown refresh error"});
      }
   }
);

const INACTIVITY_CHECK_THRESHOLD = 30 * 60 * 1000; // 30 minutes
const INACTIVITY_LOGOUT_THRESHOLD = 60 * 60 * 1000; // 1 hour

const authSlice = createSlice({
   name: "auth",
   initialState,
   reducers: {
      signOut(state) {
         state.user = null;
         state.error = null;
         state.monitoring = false;
         state.sessionInitialized = false;
         window.electron.auth("clear-token").catch((err) => console.error("Clear token failed:", err));
      },
      updateActivity(state) {
         if (state.user) {
            state.lastActivity = Date.now();
         }
      },
      refreshSession(state, action: { payload: ISafeUser }) {
         state.user = action.payload;
         state.error = null;
         state.lastActivity = Date.now();
         state.monitoring = true;
      },
      sessionCheckStarted(state) {
         if (state.user) {
            state.lastCheckTime = Date.now();
         }
      },
      startMonitoring(state) {
         if (state.user) {
            state.monitoring = true;
            state.lastActivity = Date.now();
         }
      },
      stopMonitoring(state) {
         state.monitoring = false;
      },
      markSessionInitialized(state) {
         state.sessionInitialized = true;
      }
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
            state.error = action.payload || {message: "Unknown error"};
            state.loading = false;
            state.monitoring = false;
            state.sessionInitialized = false;
         })
         .addCase(refreshSessionThunk.fulfilled, (state, action) => {
            state.user = action.payload;
            state.error = null;
            state.lastActivity = Date.now();
            state.monitoring = true;
         })
         .addCase(refreshSessionThunk.rejected, (state, action) => {
            state.error = action.payload || {message: "Unknown error"};
            state.user = null;
            state.monitoring = false;
            state.sessionInitialized = false;
         })
         .addCase(initializeSession.pending, (state) => {
            state.loading = true;
         })
         .addCase(initializeSession.fulfilled, (state) => {
            state.sessionInitialized = true;
            state.monitoring = true;
            state.loading = false;
         })
         .addCase(initializeSession.rejected, (state) => {
            state.loading = false;
            // If session init fails, clear user session
            state.user = null;
            state.monitoring = false;
            state.sessionInitialized = false;
         });
   },
});

export const {
   signOut,
   updateActivity,
   refreshSession,
   sessionCheckStarted,
   startMonitoring,
   stopMonitoring,
   markSessionInitialized
} = authSlice.actions;

export default authSlice.reducer;

// Check session validity
export const checkSession = (): AppThunk<Promise<boolean>> => async (dispatch, getState) => {
   // console.log("Checking session...");
   // Skip checking if no user and monitoring is disabled
   if (!getState().auth.user && !getState().auth.monitoring) {
      // console.log("Skipping session check: no user found");
      return false;
   }

   try {
      const result = await window.electron.auth("verify-token") as AuthResponse;
      // console.log("Session check result:", result);

      if (result && "valid" in result && result.valid && result.user) {
         dispatch(refreshSession(result.user));

         // If session is valid but not initialized, initialize it
         if (!getState().auth.sessionInitialized) {
            // console.log("Session valid but not initialized, fetching data");
            await getSessionData(dispatch);
            dispatch(markSessionInitialized());
         }

         return true;
      } else {
         // console.log("Session invalid, signing out");
         dispatch(signOut());
         return false;
      }
   } catch (error) {
      console.error("Session check failed:", error);
      dispatch(signOut());
      return false;
   }
};

// Handle inactivity
export const handleInactivity = (): AppThunk => (dispatch, getState) => {
   const {auth} = getState();

   // Skip if no user or monitoring is disabled
   if (!auth.user || !auth.monitoring) {
      return;
   }

   const now = Date.now();
   const timeSinceLastActivity = now - auth.lastActivity;
   // console.log("Time since last activity:", Math.round(timeSinceLastActivity / 1000), "seconds");

   if (timeSinceLastActivity >= INACTIVITY_LOGOUT_THRESHOLD) {
      // console.log("Logging out due to prolonged inactivity");
      dispatch(signOut());
   } else if (timeSinceLastActivity >= INACTIVITY_CHECK_THRESHOLD) {
      // Only check if we haven't checked recently (add throttling)
      const timeSinceLastCheck = now - auth.lastCheckTime;
      if (timeSinceLastCheck > 60000) { // Only check once per minute max
         // console.log("Checking session due to inactivity");
         dispatch(sessionCheckStarted());
         dispatch(checkSession()).then(valid => {
            // console.log("Inactivity check result:", valid ? "session valid" : "session invalid");
         });
      }
   }
};

// Middleware for activity monitoring
export const activityMiddleware: Middleware =
   (store: MiddlewareAPI<AppDispatch, RootState>) =>
      (next: (action: unknown) => unknown) =>
         (action: unknown) => {
            // Process the action first
            const result = next(action);

            // Skip everything if no user is logged in or monitoring is disabled
            if (!store.getState().auth.user || !store.getState().auth.monitoring) {
               return result;
            }

            const actionType = (action as Action).type;

            // Skip activity tracking for our own actions to prevent loops
            const skipActions = [
               "auth/updateActivity",
               "auth/refreshSession",
               "auth/sessionCheckStarted",
               "auth/signOut",
               "auth/startMonitoring",
               "auth/stopMonitoring",
               "auth/markSessionInitialized",
               "auth/refreshSessionThunk/pending",
               "auth/refreshSessionThunk/fulfilled",
               "auth/refreshSessionThunk/rejected",
               "auth/initializeSession/pending",
               "auth/initializeSession/fulfilled",
               "auth/initializeSession/rejected"
            ];

            if (!skipActions.includes(actionType)) {
               // console.log("Activity detected from action:", actionType);

               const now = Date.now();
               const timeSinceLastActivity = now - store.getState().auth.lastActivity;

               // If inactive for a while, refresh session
               if (timeSinceLastActivity >= INACTIVITY_CHECK_THRESHOLD) {
                  // Use setTimeout to avoid synchronous dispatch
                  setTimeout(() => {
                     // console.log("Refreshing session after inactivity");
                     store.dispatch(refreshSessionThunk());
                  }, 0);
               } else {
                  store.dispatch(updateActivity());
               }
            }

            return result;
         };

// Fetch session data with error handling and caching strategy
async function getSessionData(dispatch: ThunkDispatch<RootState, unknown, Action>) {
   // console.log("Fetching session data...");

   // Create a timeout promise to limit the total fetch time
   const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error("Session data fetch timed out")), 30000); // 30 seconds timeout
   });

   try {
      // Use Promise.race to implement timeout
      await Promise.race([
         Promise.all([
            dispatch(fetchUsers()),
            dispatch(fetchDosages()),
            dispatch(fetchDrugs()),
            dispatch(fetchForms()),
            dispatch(fetchPatients()),
         ]),
         timeoutPromise
      ]);

      // console.log("All session data fetched successfully");
   } catch (error) {
      console.error("Error fetching session data:", error);
      throw error; // Re-throw to be handled by the caller
   }
}

// Initialize session monitoring
export const initSessionMonitoring = (): AppThunk<() => void> => (dispatch, getState) => {
   // console.log("Initializing session monitoring");

   // Check session immediately and wait for result
   dispatch(checkSession()).then(isValid => {
      // console.log("Session check result:", isValid ? "valid" : "invalid");

      // Only set up monitoring if we have a valid session
      if (isValid && getState().auth.user) {
         dispatch(startMonitoring());
         // console.log("Session monitoring started");

         // Check if session data is already initialized
         if (!getState().auth.sessionInitialized) {
            // console.log("Session data not initialized, fetching data");
            getSessionData(dispatch)
               .then(() => {
                  dispatch(markSessionInitialized());
                  // console.log("Session data initialized successfully");
               })
               .catch(err => {
                  console.error("Error initializing session data:", err);
                  // Consider handling this case - maybe retry or sign out
                  dispatch(signOut());
               });
         }
      } else {
         // console.log("No valid session, monitoring not started");
      }
   }).catch(error => {
      console.error("Error during initial session check:", error);
   });

   // Use debounced handler for activity to prevent too many dispatches
   const activityHandler = debounce(() => {
      // Only update activity if user is logged in and monitoring is active
      if (getState().auth.user && getState().auth.monitoring) {
         dispatch(updateActivity());
         // console.log("User activity detected");
      }
   }, 1000); // Update at most once per second

   const activityEvents = ["keydown", "click", "scroll", "touchstart"];
   activityEvents.forEach((event) => {
      window.addEventListener(event, activityHandler, {passive: true});
   });

   // Set up inactivity check interval - this will only process if user is logged in
   const intervalId = setInterval(() => {
      dispatch(handleInactivity());
   }, Math.min(INACTIVITY_CHECK_THRESHOLD / 2, 5 * 60 * 1000)); // Every 5 minutes or half the threshold, whichever is shorter

   // Return cleanup function
   return () => {
      activityEvents.forEach((event) => {
         window.removeEventListener(event, activityHandler);
      });
      clearInterval(intervalId);
      dispatch(stopMonitoring());
   };
};

// Simple debounce implementation if you don't have lodash
function debounce(fn: any, delay: number) {
   let timeout: ReturnType<typeof setTimeout> | null = null;
   return function (...args: any[]) {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => {
         fn(...args);
      }, delay);
   };
}