export type AlertVariant = { variant?: 'info' | 'error' };

export type AlertProps = {
  title?: string;
  message?: string;
  buttonText?: string;
  callback: () => void;
} & AlertVariant &
  React.HTMLAttributes<HTMLDivElement>;
