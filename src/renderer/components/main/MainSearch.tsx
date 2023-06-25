import * as React from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import {TextField, Box, IconButton, capitalize} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import {useNavigate} from 'react-router-dom';
import {useAppSelector} from '../../util/reduxHooks';
import useReadLocalStorage from '../../common/hooks/useReadLocalStorage';
import {useAction} from '../../util/hooks';
import {useDisplay} from '../../context/DisplayProvider';
import {useDispense} from '../../context/DispenseProvider';
import renderOption from './mainSeach/renderOption';
import handleMainSearchChange from './handleMainSearchChange';
import requestSearch from './mainSeach/requestSearch';
import Chips from './mainSeach/Chips';
import {Data, SearchBy} from './mainTypes';

interface Props {
    data: Data[];
}

function MainSearch({data}: Props) {
    const [value, setValue] = React.useState('');
    const [inputVal, setInputVal] = React.useState('');
    const mainPage: { searchOption: SearchBy } | null =
        useReadLocalStorage('mainPage');
    const navigate = useNavigate();
    const mainSearch = React.useRef<HTMLInputElement>(null);
    const [searchBy, setSearchBy] = React.useState<SearchBy>('all');
    const activation = useAppSelector((state) => state.activation).status;
    const {setPatient} = useAction();
    const {handleModal} = useDisplay();
    const {setFieldValues} = useDispense();

    const getOptionLabel = (option: string | Data): string => {
        if (typeof option === 'string') {
            return option;
        }
        if (option.tradeName) {
            return option.tradeName;
        }
        if (option.name) {
            return option.name;
        }
        return '';
    };

    // * sets default search is clicked with ctrlKey true
    React.useEffect(() => {
        return setSearchBy(mainPage?.searchOption || 'all');
    }, [mainPage?.searchOption]);

    //* gets default option from local storage
    const handleChipClick = (
        by: SearchBy,
        event:
            | React.MouseEvent<HTMLDivElement, MouseEvent>
            | React.MouseEvent<HTMLButtonElement, MouseEvent>
    ) => {
        setSearchBy(by);

        if (event.ctrlKey) {
            localStorage.setItem(
                'mainPage',
                JSON.stringify({
                    searchOption: by,
                })
            );
        }
        if (mainSearch.current !== null) {
            mainSearch.current.value = '';
            return mainSearch.current.focus();
        }
        return null;
    };

    return (
        <Box sx={{pt: 2.5, pb: 3, position: 'relative'}}>
            <Chips handleChipClick={handleChipClick} searchBy={searchBy}/>
            <Autocomplete
                autoHighlight
                clearOnEscape
                autoComplete
                freeSolo
                selectOnFocus
                clearOnBlur
                handleHomeEndKeys
                id="main_search"
                filterOptions={(options, params) =>
                    requestSearch({options, params, searchBy})
                }
                disableClearable
                options={data}
                getOptionLabel={getOptionLabel}
                value={value}
                inputValue={inputVal}
                onChange={(_event, newValue) =>
                    handleMainSearchChange({
                        newValue,
                        by: searchBy,
                        navigate,
                        setValue,
                        handleModal,
                        setInputVal,
                        setPatient,
                        setFieldValues,
                    })
                }
                onInputChange={(_event, newInputValue) => {
                    setInputVal(newInputValue);
                }}
                disableListWrap
                renderOption={renderOption(searchBy)}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        margin="none"
                        placeholder={`Search ${capitalize(searchBy)}`}
                        autoFocus={activation}
                        inputRef={mainSearch}
                        onFocus={(e) => e.currentTarget.select()}
                        variant="outlined"
                    />
                )}
            />
            <IconButton
                sx={{position: 'absolute', top: 75, right: 6}}
                onClick={(e) => e.preventDefault()}
                aria-label="search"
            >
                <SearchIcon/>
            </IconButton>
        </Box>
    );
}

export default MainSearch;
