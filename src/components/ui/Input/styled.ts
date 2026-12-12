import styled from '@emotion/styled';

export const InputWrap = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--s-2);
  font-family: var(--font-secondary);
`;

export const InputLabel = styled.label`
  font-size: 1.125rem;
  color: var(--base04);
`;

export const InputFieldWrap = styled.div<{ hasError: boolean }>`
  box-sizing: border-box;
  width: 100%;
  border: 1px solid ${({ hasError }) => (hasError ? 'var(--error00)' : 'var(--base02)')};
  border-radius: var(--s-1);
  background: var(--base00);
  color: var(--base04);

  &:focus-within {
    background: var(--secondary00);
  }
`;

export const InputField = styled.input`
  box-sizing: border-box;
  width: 100%;
  padding: var(--s-1-4) var(--s-2);
  border: none;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: 1rem;

  &::placeholder {
    color: var(--secondary04);
    font-size: 0.875rem;
  }

  &:focus {
    outline: none;
  }
`;

export const InputError = styled.span`
  font-size: 0.875rem;
  color: var(--error00);
`;
