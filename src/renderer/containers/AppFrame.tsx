import * as React from 'react';
import {
    ButtonGroup,
    Button,
    IconButton,
    styled,
    Stack,
    Typography,
} from '@mui/material';
import {
    ArrowBack,
    CloseSharp,
    CropDinSharp,
    FilterNoneSharp,
    MaximizeSharp,
} from '@mui/icons-material';
import {red} from '@mui/material/colors';
import {useLocation, useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthProvider';

const CustomButton = styled(Button)(() => ({
    borderRadius: 0,
    color: '#fff',
    height: 34,
    cursor: 'default',
    WebkitAppRegion: 'no-drag',
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    '&:hover': {
        backgroundColor: 'rgb(100 116 139 / 20%)',
    },
}));

const AppFrame = ({sysActStatus}: { sysActStatus: boolean }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const {user} = useAuth();
    const [winMax, setWinMax] = React.useState<boolean>(false);

    const validatePage = (): boolean => {
        if (sysActStatus && location.pathname.split('/')[1] === 'login') {
            return !user;
        }
        return false;
    };

    // window.electron.once('maximized', (data: boolean) => {
    //     setWinMax(data);
    // });

    return (
        <Stack
            component="header"
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{
                overflow: 'hidden',
                userSelect: 'none',
                backgroundColor: '#2f2f2f',
                WebkitAppRegion: 'drag',
                position: 'fixed',
                top: 0,
                width: '100%',
                zIndex: ({zIndex}) => zIndex.tooltip,
            }}
        >
            <Stack direction="row" alignItems="center">
                <IconButton
                    aria-label="prev page"
                    size="small"
                    sx={{
                        cursor: 'default',
                        WebkitAppRegion: 'no-drag',
                        color: '#fff',
                        lineHeight: 34,
                        margin: ({spacing}) => spacing(0, 1),
                    }}
                    onClick={() => navigate(-1)}
                    disabled={validatePage()}
                >
                    <ArrowBack/>
                </IconButton>
                <Typography variant="subtitle2" sx={{pt: 0.17, color: '#fff'}}>
                    &nbsp;Pharmaware&nbsp;Dispense&nbsp;
                </Typography>
            </Stack>
            <span>
        <ButtonGroup
            variant="text"
            disableRipple
            size="small"
            aria-label="text primary button group"
        >
          <CustomButton
              sx={{
                  padding: ({spacing}) => spacing(0, 2, 1.3),
                  border: 'none !important',
              }}
              onClick={() => window.electron.minimize()}
          >
            <MaximizeSharp
                style={{
                    fontSize: 15,
                    transform: 'translateY(70%)',
                    top: '50%',
                }}
            />
          </CustomButton>
          <CustomButton
              sx={{
                  padding: ({spacing}) => spacing(0, 2),
                  border: 'none !important',
              }}
              onClick={() => window.electron.maximize()}
          >
            {(!winMax && <CropDinSharp style={{fontSize: 15}}/>) || (
                <FilterNoneSharp
                    style={{fontSize: 13, transform: 'rotate(180deg)'}}
                />
            )}
          </CustomButton>
          <CustomButton
              sx={{
                  padding: ({spacing}) => spacing(0, 1.6),
                  '&:hover': {
                      backgroundColor: red[800],
                  },
              }}
              onClick={() =>  window.electron.close()}
          >
            <CloseSharp fontSize="small"/>
          </CustomButton>
        </ButtonGroup>
      </span>
        </Stack>
    );
};
export default AppFrame;

