import * as React from 'react';
import { Box, Button, Divider, Rating, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import SendIcon from '@mui/icons-material/Send';
import StyledTextArea from '../../common/StyledTextArea';

const labels: { [key: number]: string } = {
  0.5: 'Useless',
  1: 'Useless+',
  1.5: 'Poor',
  2: 'Poor+',
  2.5: 'Ok',
  3: 'Ok+',
  3.5: 'Good',
  4: 'Good+',
  4.5: 'Excellent',
  5: 'Excellent+',
};

function getLabelText(value: number) {
  return `${value} Star${value !== 1 ? 's' : ''}, ${labels[value]}`;
}

export default function Feedback() {
  const [value, setValue] = React.useState<number | null>(2);
  const [hover, setHover] = React.useState(-1);

  return (
    <>
      <Typography variant="h5">Feedback</Typography>
      <Divider sx={{ margin: (theme) => theme.spacing(3, 0, 3) }} />
      <Box
        display="flex"
        component="form"
        pt={1}
        flexDirection="column"
        justifyContent="space-around"
        alignItems="center"
      >
        <Typography variant="body1">We value your feedback!</Typography>
        <Typography variant="body1">
          How do you rate your overall experience
        </Typography>

        <Box
          sx={{
            width: 200,
            py: 3,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Rating
            name="hover-feedback"
            value={value}
            precision={0.5}
            getLabelText={getLabelText}
            onChange={(_event, newValue) => {
              setValue(newValue);
            }}
            onChangeActive={(_event, newHover) => {
              setHover(newHover);
            }}
            emptyIcon={
              <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
            }
          />
          {value !== null && (
            <Box sx={{ ml: 2 }}>{labels[hover !== -1 ? hover : value]}</Box>
          )}
        </Box>
        <Box py={4} width="100%" display="flex" justifyContent="center">
          <StyledTextArea
            aria-label="minimum height"
            minRows={8}
            cols={10}
            id="patient_additonalInfo"
            placeholder="Tell us where we can improve!"
          />
        </Box>
        <Button color="primary" endIcon={<SendIcon />} variant="contained">
          Send
        </Button>
      </Box>
    </>
  );
}
