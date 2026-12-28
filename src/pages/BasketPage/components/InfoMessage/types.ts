export type InfoMessageVariant = { variant?: 'info' | 'error' };

export type InfoMessageProps = {
  text: string;
} & InfoMessageVariant;
