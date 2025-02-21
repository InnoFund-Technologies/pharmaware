import * as React from "react";
import {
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
import {useAppDispatch, useAppSelector} from "../lib/redux-hooks";
import {fetchUsers} from "@renderer/redux/slices/userSlice";
import {signIn} from "@renderer/redux/slices/authSlice";

interface LocationState {
    from: string;
}

const Login = () => {
    const dispatch = useAppDispatch();
    const {
        loading,
        error: authError,
        user,
    } = useAppSelector((state) => state.auth);
    const {users, status} = useAppSelector((state) => state.users);
    const location = useLocation();
    const navigate = useNavigate();

    const {from} = location.state as LocationState;

    React.useEffect(() => {
        console.log({loading, authError: authError, user});
        if (status !== "succeeded") dispatch(fetchUsers());
    }, [dispatch]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const credentials = {
            email: event.currentTarget.email.value,
            password: event.currentTarget.password.value,
        };

        try {
            const user = await dispatch(signIn(credentials)).unwrap();
            if (user)
                navigate(from || '/', {replace: true})
        } catch (error) {
            console.error("Login failed:", error);
        }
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
              {/* user select */}
              <Autocomplete
                options={users}
                disableClearable
                noOptionsText="User not found!"
                autoHighlight
                openOnFocus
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
                    variant="outlined"
                    name="email"
                    id="email"
                    label="Email"
                  />
                )}
              />
              {/* password field */}
              <TextField
                fullWidth
                error={!!authError}
                name="password"
                id="password"
                type="password"
                required
                label="Password"
                variant="outlined"
                helperText={authError}
              />
              <Button
                type="submit"
                variant="contained"
                loading={loading}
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
