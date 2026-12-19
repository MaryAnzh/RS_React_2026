import styled from '@emotion/styled';

export const CardWrap = styled.article`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--s-2);
  padding: var(--s-2);
`;

export const CardImage = styled.img`
  width: 100%;
  aspect-ratio: 1 / 1;
  height: auto;
  border-radius: var(--s-1);
  object-fit: cover;
`;
