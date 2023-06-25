import * as React from 'react';
import { useAppSelector } from '../util/reduxHooks';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import {Button, Container, Divider, Grid} from '@mui/material';
import Header from "@renderer/components/header/Header";
import UserCard from "@renderer/components/users/UserCards";
import {useDisplay} from "@renderer/context/DisplayProvider";

export const Users = () => {
    const users = useAppSelector((state) => state.users);
    const { handleModal } = useDisplay();

    return (
        <Container>
            <Header header="User Management">
                <Button
                    variant="contained"
                    onClick={() => handleModal({ show: 'modal' })}
                    color="primary"
                    startIcon={<PersonAddIcon />}
                >
                    Add Employee
                </Button>
            </Header>

            <Divider sx={{ my: 3 }} />
            <Grid container spacing={3}>
                {users.map((user) => (
                    <Grid item xs={4} lg={3} key={user.id}>
                        <UserCard user={user} />
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default Users;
