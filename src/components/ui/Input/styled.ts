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
  color: var(--label-text);
`;

export const InputFieldWrap = styled.div<{ hasError: boolean }>`
  box-sizing: border-box;
  width: 100%;
  height: var(--s-5);
  display: flex;
  align-items: center;
  padding: var(--s-1) var(--s-2);
  border: 1px solid ${({ hasError }) => (hasError ? 'var(--error00)' : 'var(--field-border)')};
  border-radius: var(--s-1);
  background: var(--field-bg);
  color: var(--field-text);

  &:focus-within {
    background: var(--field-bg-focus);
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
    color: var(--field-placeholder);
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
