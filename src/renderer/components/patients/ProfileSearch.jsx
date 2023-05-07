import React from 'react';
import PropTypes from 'prop-types';
import { styled } from '@mui/material';
import TextField from "@mui/material/TextField";

const StyledInputElement = styled('input')`
  width: 40px;
  height: 35px;
  margin-right: 2px;
  font-size: 1rem;
  font-family: IBM Plex Sans, sans-serif;
  font-weight: 400;
  line-height: 1.4375em;
  background: rgb(243 246 249 / 9%);
  border: none;
  border-radius: 10px;
  color: #efefef;
  padding: 0;

  &:focus {
    outline: none;
  }
`;

const ProfileSearch = ({ onChange, srchWidth }) => {
  const [value, setValue] = React.useState('');
  const pntDrgSrch = React.useRef(null);

  React.useEffect(() => {
    const el = pntDrgSrch.current.querySelector('input');
    if (srchWidth) {
      el.style.transition = 'width 300ms ease';
      el.style.width = '220px';
      el.style.paddingLeft = '15px';
    } else {
      el.style.transition = 'width 300ms ease';
      el.style.width = '0';
    }
  }, [srchWidth]);

  const handleBlur = (e) => {
    e.target.value = '';
  };
  const handleChange = (event) => {
    setValue(event.target.value);
    return onChange(event);
  };
  return (
    <TextField
      onBlur={handleBlur}
      onFocus={(e) => e.target.select()}
      components={{ Input: StyledInputElement }}
      value={value}
      placeholder="Search drugs"
      ref={pntDrgSrch}
      onChange={handleChange}
    />
  );
};

ProfileSearch.propTypes = {
  onChange: PropTypes.func.isRequired,
  srchWidth: PropTypes.bool.isRequired,
};

export default ProfileSearch;
