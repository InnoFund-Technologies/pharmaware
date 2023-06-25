import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import {Avatar, CardActionArea} from '@mui/material';

interface UserCardProps {
    user: {
        id: string,
        name: string,
        password: string,
        designation: string,
        email: string,
        gender: string,
        address: { house: string, city: string, state: string },
        phone: string,
        website: string,
    }
}

const UserCard = ({user}: UserCardProps) => (
    <Card sx={{minWidth: 275, borderRadius: 2}}>
        <CardActionArea href={`${user.id}`}>
            <CardContent>
                <Avatar sx={{height: 100, width: 100, margin: '20px auto 24px'}}/>
                <Typography variant="h6">{`${user.name}`}</Typography>
                <Typography sx={{mb: 1.5}} variant="body1" color="text.secondary">
                    {user.designation}
                </Typography>
                <Typography sx={{mb: 1.5}} variant="body2" color="text.secondary">
                    {user.email}
                </Typography>
                <Typography sx={{mb: 1.5}} variant="body2" color="text.secondary">
                    {user.phone}
                </Typography>
            </CardContent>
        </CardActionArea>
    </Card>
);

export default UserCard;
