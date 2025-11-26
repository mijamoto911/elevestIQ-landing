import clsx from 'clsx';
import React, { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'outline';
type Size = 'md' | 'lg';

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = {
  as?: 'button';
} & ButtonHTMLAttributes<HTMLButtonElement> &
  CommonProps;

type ButtonAsLink = {
  as: 'a';
} & AnchorHTMLAttributes<HTMLAnchorElement> &
  CommonProps;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button(props: ButtonProps) {
  const {
    as = 'button',
    variant = 'primary',
    size = 'md',
    className,
    children,
    ...rest
  } = props;

  const classes = clsx('btn', `btn--${variant}`, `btn--${size}`, className);

  if (as === 'a') {
    const p = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a {...p} className={classes}>
        {children}
      </a>
    );
  }

  const p = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button {...p} className={classes}>
      {children}
    </button>
  );
}
