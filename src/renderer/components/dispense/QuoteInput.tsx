import * as React from 'react';
import { grey } from '@mui/material/colors';
import { Box, Divider, InputBase, InputBaseProps, styled } from '@mui/material';
import { useDispense } from '../../context/DispenseProvider';

const Label = styled('label', {
  shouldForwardProp: (prop) => prop !== 'focus',
})<{ focus: boolean; htmlFor?: string }>(({ theme, focus }) => {
  const bgColor = () => {
    if (theme.palette.mode === 'light') {
      return grey[300];
    }
    return focus ? 'rgb(50 50 50)' : 'rgb(0 0 0 / 26%)';
  };
  return {
    margin: 0,
    backgroundColor: bgColor(),
    userSelect: 'none',
    height: theme.spacing(4.5),
    whiteSpace: 'nowrap',
    padding: '0.375rem 0.75rem',
    borderRadius: '0.25rem 0 0 0.25rem',
    flex: 1,
  };
});

const InputEl = styled(InputBase, {
  shouldForwardProp: (prop) => prop !== 'label',
})<{ label?: string }>(({ theme, label }) => ({
  display: 'block',
  height: theme.spacing(4.5),
  padding: '0.375rem 0.75rem',
  fontSize: theme.typography.pxToRem(16),
  lineHeight: ' 1.5',
  flex: '100%',
  color: 'inherit',
  backgroundColor:
    theme.palette.mode === 'light' ? grey[300] : 'rgb(0 0 0 / 26%)',
  backgroundClip: 'padding-box',
  borderRadius: label ? '0 0.25rem 0.25rem 0' : '0.25rem',
  position: 'relative',
  input: {
    fontSize: 'inherit',
  },
}));

interface Props extends InputBaseProps {
  label?: string;
}

type ChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>;

type FocusEvent = React.FocusEvent<
  HTMLInputElement | HTMLTextAreaElement,
  Element
>;

const QuoteInput = (props: Props) => {
  const {
    label,
    id,
    value,
    onKeyDown,
    onChange = () => {},
    onFocus = () => {},
    onBlur = () => {},
    ...other
  } = props;
  const [inputValue, setInputValue] = React.useState(value);
  const [isFocused, setIsFocused] = React.useState(false);
  const { addToRefs } = useDispense();

  const handleChange = (event: ChangeEvent) => {
    setInputValue(event.target.value);
    return (cb: (event: ChangeEvent) => void) => cb(event);
  };

  const handleFocus = (event: FocusEvent) => {
    setIsFocused(true);
    return () => onFocus(event);
  };
  const handleBlur = (event: FocusEvent) => {
    setIsFocused(false);
    return () => onBlur(event);
  };

  React.useEffect(() => {
    setInputValue(value);
  }, [value]);

  return (
    <Box
      sx={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}
    >
      {label ? (
        <Label focus={isFocused} htmlFor={id}>
          {label}
        </Label>
      ) : undefined}

      <Divider orientation="vertical" flexItem sx={{ height: 0 }} />
      <InputEl
        label={label}
        // eslint-disable-next-line react/jsx-props-no-spreading
        {...other}
        onKeyDown={onKeyDown}
        id={id}
        onFocus={(event) => handleFocus(event)}
        onBlur={(event) => handleBlur(event)}
        ref={addToRefs}
        size="small"
        value={inputValue}
        onChange={(event) => handleChange(event)(onChange)}
      />
    </Box>
  );
};

QuoteInput.defaultProps = {
  label: '',
};

export default QuoteInput;
