import { Box, BoxProps, styled } from '@mui/material';

interface SectionProps extends BoxProps {
  noScroll?: boolean;
}

const Section = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'noScroll',
})<SectionProps>(({ theme, noScroll }) => ({
  overflowY: noScroll ? 'hidden' : 'scroll',
  position: 'relative',
  overflowX: 'hidden',
  textTransform: 'capitalize',
  backgroundColor: theme.palette.background.paper,
  height: 'calc(100% - 34px)',
  marginTop: -6.25,
}));

Section.defaultProps = {
  noScroll: false,
  px: 2,
  pb: 8,
  pt: 3.25,
  component: 'section',
};

export default Section;
