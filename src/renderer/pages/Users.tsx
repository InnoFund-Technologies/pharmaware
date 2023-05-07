import * as React from 'react';
import { useAppSelector } from '../util/reduxHooks';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { Button, Divider, Grid } from '@mui/material';
import Section from '../containers/Section';
import UserCard from '../components/users/Usercards';
import Header from '../components/header/Header';
import { useDisplay } from '../context/DisplayProvider';

export const Users = () => {
  const users = useAppSelector((state) => state.users);
  const { handleModal } = useDisplay();

  return (
    <Section>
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
    </Section>
  );
};

export default Users;
