import React from 'react';
import TextField from "@mui/material/TextField";

interface ProfileSearchProps {
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    searchWidth: boolean
}

const ProfileSearch = ({onChange, searchWidth}: ProfileSearchProps) => {
    const [value, setValue] = React.useState('');
    const patientDrugSearch = React.useRef(null);

    React.useEffect(() => {
        const el = patientDrugSearch.current.querySelector('input');
        if (searchWidth) {
            el.style.transition = 'width 300ms ease';
            el.style.width = '220px';
            el.style.paddingLeft = '15px';
        } else {
            el.style.transition = 'width 300ms ease';
            el.style.width = '0';
        }
    }, [searchWidth]);

    const handleBlur = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        event.target.value = '';
    };
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
        return onChange(event);
    };
    return (
        <TextField
            onBlur={handleBlur}
            onFocus={(e) => e.target.select()}
            value={value}
            placeholder="Search drugs"
            ref={patientDrugSearch}
            onChange={handleChange}
        />
    );
};

export default ProfileSearch;
