import styled from '@emotion/styled';

export const InputWrap = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--size-2);
  font-family: var(--font-secondary);
`;

export const InputLabel = styled.label`
  font-size: 1.125rem;
  color: var(--text-secondary);
`;

export const InputFieldWrap = styled.div<{ hasError: boolean }>`
  box-sizing: border-box;
  width: 100%;
  height: var(--size-5);
  display: flex;
  align-items: center;
  padding: var(--size-1) var(--size-2);
  border: 1px solid ${({ hasError }) => (hasError ? 'var(--error-00)' : 'var(--secondary-04)')};
  border-radius: var(--size-1);
  background: var(--base-02);
  color: var(--secondary-02);

  &:focus-within {
    background: var(--base-00);
  }
`;

export const InputField = styled.input`
  box-sizing: border-box;
  width: 100%;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: 1rem;

  &::placeholder {
    color: var(--secondary-03);
    font-size: 0.875rem;
  }

  &:focus {
    outline: none;
  }
`;

export const InputError = styled.span`
  font-size: 0.875rem;
  color: var(--error-01);
`;
