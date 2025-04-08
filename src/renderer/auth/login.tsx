import * as React from "react";
import {
   Alert,
   Autocomplete,
   Box,
   Button,
   Divider,
   Link as MuiLink,
   ListItem,
   ListItemText,
   Paper,
   Stack,
   TextField,
   Typography,
} from "@mui/material";
import {Link, useLocation, useNavigate} from "react-router-dom";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import {fetchUsers} from "@redux/slices/userSlice";
import {signIn} from "@redux/slices/authSlice";

interface LocationState {
   from: string;
}

interface AuthError {
   email: string;
   password: string;
}

const Login = () => {
   const dispatch = useAppDispatch();
   const {
      loading,
      error,
   } = useAppSelector((state) => state.auth);
   const [authError, setAuthError] = React.useState<AuthError>({
      email: '',
      password: '',
   });
   const {users, status} = useAppSelector((state) => state.users);
   const location = useLocation();
   const navigate = useNavigate();

   const {from} = location.state as LocationState;

   React.useEffect(() => {
      if (status !== "succeeded") dispatch(fetchUsers());
   }, [dispatch]);

   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const credentials = {
         email: event.currentTarget.email.value,
         password: event.currentTarget.password.value,
      };

      dispatch(signIn(credentials))
         .unwrap()
         .then(() => {
            navigate(from || '/', {replace: true});
         })
         .catch(error => {
            // Reset errors first
            setAuthError({
               email: '',
               password: '',
            });

            // Handle validation errors
            if (error?.details) {
               error.details.forEach((detail: { field: keyof AuthError; message: string }) => {
                  if (detail.field in authError) {
                     setAuthError(prev => ({
                        ...prev,
                        [detail.field]: detail.message
                     }));
                  }
               });
            } else {
               // Handle other types of errors (like network errors)
               console.error('Login error:', error);
            }
         });
   };

   return (
      <Paper
         component="form"
         autoComplete="on"
         autoCorrect="off"
         onSubmit={handleSubmit}
         noValidate
         sx={{
            width: 460,
            position: "absolute",
            textAlign: "center",
            borderRadius: 4,
            p: 3,
            left: "50%",
            top: "56%",
            transform: "translate(-50%,-50%)",
         }}
      >
         <Stack spacing={4} sx={{position: "relative"}}>
            <Typography variant="h4" sx={{textTransform: "initial"}}>
               Log in
            </Typography>
            <Box marginTop={3} marginBottom={5}>
               <Divider/>
            </Box>

            {error && 'message' in error && <Alert severity="error">
               {error?.message}
            </Alert>
            }

            {/* user select */}
            <Autocomplete
               options={users}
               disableClearable
               noOptionsText="User not found!"
               autoHighlight
               openOnFocus
               onInputChange={() => {
                  setAuthError(prev => ({
                     ...prev,
                     email: '',
                  }));
               }}
               getOptionLabel={(option) => option.email}
               renderOption={(props, option) => (
                  <ListItem {...props} key={option.id}>
                     <ListItemText
                        primary={`${option.firstName} ${option.lastName}`}
                        secondary={option.email}
                     />
                  </ListItem>
               )}
               renderInput={(params) => (
                  <TextField
                     {...params}
                     error={!!authError?.email}
                     variant="outlined"
                     name="email"
                     id="email"
                     label="Email"
                     helperText={authError?.email}
                  />
               )}
            />
            {/* password field */}
            <TextField
               fullWidth
               error={!!authError?.password}
               name="password"
               id="password"
               type="password"
               required
               label="Password"
               onChange={() => {
                  setAuthError(prev => ({
                     ...prev,
                     password: '',
                  }));
               }}
               variant="outlined"
               helperText={authError?.password}
            />
            <Button
               type="submit"
               variant="contained"
               disabled={loading || !!(error && 'message' in error && error.message.includes('attempts'))}
               sx={{my: 3, px: 4}}
               color="primary"
            >
               {loading ? 'Logging in...' : 'Log in'}
            </Button>
            <MuiLink component={Link} to="/dispensing/quotation">
               Make a quotation!
            </MuiLink>
         </Stack>
      </Paper>
   );
};

export default Login;