import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export const RouterLink = React.forwardRef((props, ref) => (
   <Link ref={ref} to="/" {...props} role={undefined} />
));

export const RouterNavLink = React.forwardRef((props, ref) => (
   <NavLink ref={ref} to="/" {...props} role={undefined} />
));
