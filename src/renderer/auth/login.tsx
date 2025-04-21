import * as React from "react";
import {useEffect} from "react";
import {
   Autocomplete,
   Avatar,
   Box,
   Button,
   Divider,
   IconButton,
   InputAdornment,
   Link as MuiLink,
   ListItem,
   ListItemText,
   Paper,
   Stack,
   TextField,
   Typography,
   useTheme,
} from "@mui/material";
import {Link, useLocation, useNavigate} from "react-router-dom";
import {useAppDispatch, useAppSelector} from "@lib/redux-hooks";
import {signIn} from "@redux/slices/authSlice";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import {fetchUsers} from "@redux/slices/userSlice";
import {useSnackbar} from "@components/ui/snackbar";
import {loadingState} from "@redux/types";

interface LocationState {
   from: string;
}

interface AuthError {
   email: string;
   password: string;
}

const Login = () => {
   const theme = useTheme();
   const [showPassword, setShowPassword] = React.useState(false);
   const dispatch = useAppDispatch();
   const snackbar = useSnackbar();
   const [open, setOpen] = React.useState(false);
   const {loading, error} = useAppSelector((state) => state.auth);
   const [authError, setAuthError] = React.useState<AuthError>({
      email: '',
      password: '',
   });
   const passwordRef = React.useRef<HTMLInputElement>(null);
   const {users, status} = useAppSelector((state) => state.users);
   const location = useLocation();
   const navigate = useNavigate();

   const {from} = location.state as LocationState;

   useEffect(() => {
      if (users.length === 0 || error) dispatch(fetchUsers());
   }, [open, users]);

   useEffect(() => {
      if (error?.message) {
         snackbar.error(error.message);
      }
   }, [error]);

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

   const handleTogglePasswordVisibility = () => {
      setShowPassword(!showPassword);
   };

   const isLockedOut =
      error &&
      'message' in error &&
      error.message.includes('attempts');

   return (
      <Paper
         component="form"
         autoComplete="on"
         autoCorrect="off"
         onSubmit={handleSubmit}
         noValidate
         sx={{
            width: 520,
            position: "absolute",
            textAlign: "center",
            p: 3,
            left: "50%",
            top: {xs: "54%", lg: "50%"},
            transform: "translate(-50%,-50%)",
         }}
      >
         <Stack spacing={6} sx={{position: "relative"}}>
            <Box
               sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  mb: 2,
               }}
            >
               <Avatar sx={{bgcolor: theme.palette.primary.main, mb: 1}}>
                  <LockOutlinedIcon/>
               </Avatar>
               <Typography variant="h4" component="h1" fontWeight="600">
                  Log in
               </Typography>
            </Box>
            <Box marginTop={3} marginBottom={5}>
               <Divider/>
            </Box>

            {/* user select */}
            <Autocomplete
               options={users}
               open={open}
               onOpen={() => setOpen(true)}
               disableClearable
               loading={status === loadingState.loading}
               noOptionsText="User not found!"
               openOnFocus
               onClose={() => {
                  setOpen(false)
                  passwordRef.current?.focus()
               }}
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
               inputRef={passwordRef}
               error={!!authError?.password}
               name="password"
               id="password"
               type={showPassword ? "text" : "password"}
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
               slotProps={{
                  input: {
                     endAdornment: (
                        <InputAdornment position="end">
                           <IconButton
                              aria-label="toggle password visibility"
                              onClick={handleTogglePasswordVisibility}
                              edge="end"
                           >
                              {showPassword ? <VisibilityOffIcon/> : <VisibilityIcon/>}
                           </IconButton>
                        </InputAdornment>
                     ),
                  }
               }}
            />
            <Button
               type="submit"
               variant="contained"
               disabled={loading || !!isLockedOut}
               sx={{my: 3, px: 4}}
               color="primary"
            >
               Log in
            </Button>
            <MuiLink component={Link} to="/dispensing/quotation">
               Make a quotation!
            </MuiLink>
         </Stack>
      </Paper>
   );
};

export default Login;