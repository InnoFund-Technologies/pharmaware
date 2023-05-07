import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import { Box, Divider, Grid, Paper, Typography } from '@mui/material';

interface UserDetailsProps {
  user: {
    email: string;
  };
}

const UserDetails = ({ user }: UserDetailsProps) => (
  <Grid container spacing={3}>
    <Grid item xs={6} lg={4}>
      <Paper sx={{ p: 3 }}>
        <Box paddingBottom={2}>
          <Typography variant="h6">Personal Information</Typography>
        </Box>
        <Grid container item spacing={2} xs={12}>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Passport No
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={6}
          >
            9876543210
          </Grid>
          <Grid item container spacing={2}>
            <Grid
              container
              alignItems="center"
              justifyContent="flex-start"
              item
              xs={6}
            >
              Passport Exp Date.
            </Grid>
            <Grid
              item
              container
              alignItems="center"
              justifyContent="flex-start"
              xs={6}
            >
              9876543210
            </Grid>
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Tel
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={6}
          >
            +263718813174
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Natinality
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={6}
          >
            Zimbabwean
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Religion
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={6}
          >
            Christian
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Marital status
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={6}
          >
            Married
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Employment of spouse
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={6}
          >
            +263718813174
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            No. of children
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={6}
          >
            2
          </Grid>
        </Grid>
      </Paper>
    </Grid>
    <Grid item xs={6} lg={4} sx={{ fontSize: (theme) => theme.spacing(1.9) }}>
      <Paper sx={{ p: 3 }}>
        <Box paddingBottom={2}>
          <Typography variant="h6">Emergency Contact</Typography>
        </Box>
        <Grid container item spacing={2} xs={12}>
          <Grid item xs={12}>
            <Typography variant="body1">Primary</Typography>
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Name
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            John Doe
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Realationship
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Father
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Mobile
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            9876543210, 9876543210
          </Grid>
          <Divider />
          <Grid item xs={12}>
            <Typography variant="body1">Secondary</Typography>
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Name
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            John Doe
          </Grid>
          <Grid item container spacing={2}>
            <Grid
              container
              alignItems="center"
              justifyContent="flex-start"
              item
              xs={6}
            >
              Realationship
            </Grid>
            <Grid
              item
              container
              alignItems="center"
              justifyContent="flex-start"
              xs={4}
              sx={{ whiteSpace: 'nowrap' }}
            >
              Father
            </Grid>
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Mobile
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            9876543210, 9876543210
          </Grid>
        </Grid>
      </Paper>
    </Grid>
    <Grid item xs={6} lg={4}>
      <Paper sx={{ p: 3 }}>
        <Box paddingBottom={2}>
          <Typography variant="h6">Bank Information</Typography>
        </Box>
        <Grid container item spacing={2} xs={12}>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Bank name
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            ICICI Bank
          </Grid>
          <Grid item container spacing={2}>
            <Grid
              container
              alignItems="center"
              justifyContent="flex-start"
              item
              xs={6}
            >
              Bank account No.
            </Grid>
            <Grid
              item
              container
              alignItems="center"
              justifyContent="flex-start"
              xs={4}
              sx={{ whiteSpace: 'nowrap' }}
            >
              159843014641
            </Grid>
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            IFSC Code
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            ICI24504
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            PAN No
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            TC000Y56
          </Grid>
        </Grid>
      </Paper>
    </Grid>
    <Grid item xs={6} lg={4}>
      <Paper sx={{ p: 3 }}>
        <Box paddingBottom={2}>
          <Typography variant="h6">Family Information</Typography>
        </Box>
        <Grid container item spacing={2} xs={12}>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Mobile:
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            +263718813174
          </Grid>
          <Grid item container spacing={2}>
            <Grid
              container
              alignItems="center"
              justifyContent="flex-start"
              item
              xs={6}
            >
              Email:
            </Grid>
            <Grid
              item
              container
              alignItems="center"
              justifyContent="flex-start"
              xs={4}
              sx={{ whiteSpace: 'nowrap' }}
            >
              {user.email}
            </Grid>
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Address:
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            +263718813174
          </Grid>
          <Grid
            container
            alignItems="center"
            justifyContent="flex-start"
            item
            xs={6}
          >
            Gender:
          </Grid>
          <Grid
            item
            container
            alignItems="center"
            justifyContent="flex-start"
            xs={4}
            sx={{ whiteSpace: 'nowrap' }}
          >
            +263718813174
          </Grid>
        </Grid>
      </Paper>
    </Grid>
    <Grid item xs={6} lg={4}>
      <Paper sx={{ p: 3 }}>
        <Box paddingBottom={2}>
          <Typography variant="h6">Education Information</Typography>
        </Box>
        <Timeline>
          <TimelineItem>
            <TimelineOppositeContent>
              <Typography color="text.secondary">
                International College of Arts and Science (UG)
              </Typography>
              <Typography color="text.secondary">
                Bsc Computer Science
              </Typography>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <Typography>2005 - 2007</Typography>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineOppositeContent>
              <Typography>
                International College of Arts and Science (PG)
              </Typography>
              <Typography>Msc Computer Science</Typography>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <Typography color="text.secondary">2000 - 2003</Typography>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </Paper>
    </Grid>
    <Grid item xs={6} lg={4}>
      <Paper sx={{ p: 3 }}>
        <Box paddingBottom={2}>
          <Typography variant="h6">Experience</Typography>
        </Box>
        <Timeline>
          <TimelineItem>
            <TimelineOppositeContent>
              <Typography color="text.secondary">2021</Typography>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <Typography>Web Designer at Zen Corporation</Typography>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineOppositeContent>
              <Typography>2016</Typography>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <Typography color="text.secondary">
                Web Designer at Ron-tech
              </Typography>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineOppositeContent>
              <Typography color="text.secondary">2011</Typography>
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <Typography>Web Designer at Dalt Technology</Typography>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </Paper>
    </Grid>
  </Grid>
);

export default UserDetails;
