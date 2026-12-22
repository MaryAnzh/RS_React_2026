import styled from '@emotion/styled';
import { Image, Typography } from '~components';
import { MEDIA_MAX_WIDTH } from '~constants';

export const AboutWrap = styled.section`
  width: 100%;
  height: 100%;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  padding: var(--s-2);
  gap: var(--s-4);

  overflow: auto;
`;

export const AboutContent = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-rows: max-content auto;
  color: var(--base01);
  font-weight: 300;
  gap: var(--s-4);

  @media ${MEDIA_MAX_WIDTH.MOBILE} {
    display: flex;
    flex-direction: column;
    gap: var(--s-2);
  }
  }
`;

export const AuthorImg = styled(Image)`
  grid-column: 2;
  grid-row: 1 / 2;
  width: 100%;
  max-width: 360px;
  aspect-ratio: 1 / 1;
  overflow: hidden;
`;

export const AuthorInfo = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--s-2);
  a {
    width: fit-content;
    transition: 0.3s ease;
    text-decoration: none;
    padding: var(--s-1) var(--s-2);
    outline: 1px solid var(--base01);
    border-radius: var(--s-1);

    display: flex;
    gap: var(--s-2);
    svg {
      height: var(--s-2);
    }

    &:hover {
      outline: 1px solid var(--base02);
      background-color: var(--base02);

      span {
        color: var(--base00);
      }
    }
  }
`;

export const AboutInfo = styled(Typography)`
  width: 100%;
  grid-column: 1 / 3;
  display: flex;
  flex-direction: column;
  gap: var(--s-2);
  span {
    display: block;
    color: var(--base01);
    font-weight: 300;

    &::first-letter {
      padding-left: var(--s-3);
  }
`;

export const InfoList = styled.ul`
  list-style: disc;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--s-1);
  li {
    display: flex;
    gap: var(--s-1);
  }
`;

export const Highlight = styled(Typography)`
  font-weight: bold;
  color: var(--base00);
`;

export const LinkToRS = styled(Typography)`
  transition: color 0.3s ease;
  cursor: pointer;
  color: var(--base01);
  background: none;
`;
