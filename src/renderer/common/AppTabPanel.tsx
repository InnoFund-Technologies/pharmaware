import PropTypes from 'prop-types';

interface AppTabPanelProps {
  children: JSX.Element;
  tabValue: string;
  index: number;
}

const AppTabPanel = ({ children, tabValue, index }: AppTabPanelProps) =>
  +tabValue === index && children;

AppTabPanel.propTypes = {
  children: PropTypes.node.isRequired,
  tabValue: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
};

export default AppTabPanel;
