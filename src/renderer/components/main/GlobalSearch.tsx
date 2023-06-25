import {backdropClasses, Box, IconButton, Modal} from '@mui/material';
import {Close} from '@mui/icons-material';
import {useAppSelector} from '../../util/reduxHooks';
import {useAction} from '../../util/hooks';
import MainSearchTile from './MainSearchTile';

const GlobalSearch = () => {
    const globalSearch: boolean = useAppSelector((state) => state.globalSearch);
    const {handleGlobalSearch} = useAction();
    return (
        <Modal
            open={globalSearch}
            sx={{
                top: 34,
                [`& .${backdropClasses.root}`]: {
                    top: 34
                },
            }}
            onClose={() => handleGlobalSearch()}
        >
            <Box
                sx={{
                    position: 'absolute',
                    top: '40%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    minWidth: 720,
                    overflow: 'hidden',
                    maxHeight: {xs: '95%', md: '90%'},
                    maxWidth: {xs: '90%', md: '95%'},
                    boxShadow: 3,
                    borderRadius: 3,
                }}
            >
                <MainSearchTile/>
                <IconButton
                    onClick={() => handleGlobalSearch()}
                    sx={{position: 'absolute', right: 10, top: 9}}
                >
                    <Close/>
                </IconButton>
            </Box>
        </Modal>
    );
};

export default GlobalSearch;
