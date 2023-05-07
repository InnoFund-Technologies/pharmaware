import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Avatar, CardActionArea } from '@mui/material';

interface UsercardProps {
  user: {
    id: number;
    name: string;
    password: string;
    desig: string;
    email: string;
    sex: string;
    address: {
      house: string;
      city: string;
      state: string;
    };
    phone: string;
    website: string;
  };
}

const Usercard = ({ user }: UsercardProps) => (
  <Card sx={{ minWidth: 275, borderRadius: 2 }}>
    <CardActionArea href={`${user.id}`}>
      <CardContent>
        <Avatar sx={{ height: 100, width: 100, margin: '20px auto 24px' }} />
        <Typography variant="h6">{`${user.name}`}</Typography>
        <Typography sx={{ mb: 1.5 }} variant="body1" color="text.secondary">
          {user.desig}
        </Typography>
        <Typography sx={{ mb: 1.5 }} variant="body2" color="text.secondary">
          {user.email}
        </Typography>
        <Typography sx={{ mb: 1.5 }} variant="body2" color="text.secondary">
          {user.phone}
        </Typography>
      </CardContent>
    </CardActionArea>
  </Card>
);

export default Usercard;
