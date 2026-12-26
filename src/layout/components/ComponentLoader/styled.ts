import styled from '@emotion/styled';

export const ComponentLoaderWrap = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: var(--s-2);
  gap: var(--s-4);

  p {
    color: var(--accent00);
    animation: fadeIn 1.2s infinite;

    @keyframes fadeIn {
      0% {
        opacity: 1;
      }
      30% {
        opacity: 0.4;
      }
      100% {
        opacity: 1;
      }
    }
  }
`;
