import styled from '@emotion/styled';
import { MEDIA_MAX_WIDTH } from '../../../../constants/media';

export const DetailPanelWrap = styled.section`
  width: 100%;
  height: 100%;
  display: flex;
  padding: var(--s-2);
  gap: var(--s-2);
`;

export const DetailPanelContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--s-2);
  justify-content: flex-end;

  button:nth-of-type(2) {
    display: flex;
  }
  button:nth-of-type(1) {
    display: none;
  }

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    position: relative;
    button {
      position: absolute;
      top: var(--s-0);
      right: var(--s-0);
    }
    button:nth-of-type(2) {
      display: none;
    }
    button:nth-of-type(1) {
      display: flex;
    }
  }
`;
