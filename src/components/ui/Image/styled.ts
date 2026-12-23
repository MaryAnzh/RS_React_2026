import styled from '@emotion/styled';

export const ImageWrap = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--size-1);
  outline: 1px solid var(--secondary-03);
  outline-offset: -1px;
  overflow: hidden;
`;

export const ImageLoader = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  & > div {
    transform: scale(0.5);
  }
`;

export const ImageTag = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
