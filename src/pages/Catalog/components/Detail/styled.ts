import styled from '@emotion/styled';
import { Image } from '~components';
import { MEDIA_MAX_WIDTH } from '../../../../constants/media';

export const DetailWrap = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--s-1);
  text-align: left;
  overflow: hidden;

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    height: 100%;
    display: grid;
    grid-template-columns: 1fr 2fr;
    grid-template-rows: repeat(3, auto);
    gap: var(--s-1) var(--s-3);

    h3 {
      grid-column: 2;
      grid-row: 1;
    }

    span:nth-of-type(1) {
      grid-column: 2;
      grid-row: 2;
    }
    span:nth-of-type(2) {
      grid-column: 2;
      grid-row: 3;
      align-self: start;
      justify-self: start;
    }
  }
`;

export const DetailImage = styled(Image)`
  width: 100%;
  height: 100%;
  border-radius: var(--s-1);

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    height: 100%;
    grid-column: 1;
    grid-row: 1 / 4;
    overflow: hidden;
  }
`;
