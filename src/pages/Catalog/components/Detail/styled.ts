import styled from '@emotion/styled';
import { Image } from '~components';

export const DetailWrap = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: var(--base02);
  gap: var(--s-1);
  padding: var(--s-2);
  text-align: left;
`;

export const DetailImage = styled(Image)`
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--s-1);
  object-fit: cover;
`;
