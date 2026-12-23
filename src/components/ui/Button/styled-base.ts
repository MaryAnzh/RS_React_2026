import styled from '@emotion/styled';

export const ButtonDefault = styled.button`
  box-sizing: border-box;
  position: relative;
  padding: 0;
  margin: 0;
  border: none;
  background: none;
  box-shadow: none;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.3s ease;
  cursor: pointer;
  outline: none;
  color: inherit;

  &:disabled {
    pointer-events: none;
    opacity: 0.8;
  }

  &:focus {
    outline: none;
    border: none;
  }
`;
