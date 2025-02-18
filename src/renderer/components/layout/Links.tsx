import * as React from "react";
import { Link, NavLink, LinkProps, NavLinkProps } from "react-router-dom";

export const RouterLink = React.forwardRef<HTMLAnchorElement, LinkProps>(
  (props, ref) => <Link ref={ref} {...props} to="/" role={undefined} />
);

export const RouterNavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  (props, ref) => <NavLink ref={ref} {...props} to="/" role={undefined} />
);
