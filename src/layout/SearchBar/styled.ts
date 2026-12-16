import styled from '@emotion/styled';
import { Button } from '../../components/ui';
import { MEDIA_BREAKPOINTS } from '~constants';

export const SearchForm = styled.form`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--s-2);

  @media (min-width: ${MEDIA_BREAKPOINTS.TABLET}px) {
    grid-template-columns: 1fr auto auto;
    align-items: flex-end;
  }
`;

export const InputSlot = styled.div`
  width: 100%;
  grid-column: 1 / 3;

  @media (min-width: ${MEDIA_BREAKPOINTS.TABLET}px) {
    grid-column: 1 / 2;
  }
`;

export const UnitsSelect = styled.select`
  padding: var(--s-1-4) var(--s-2);
  border: 1px solid var(--base02);
  border-radius: var(--s-1);
  background: var(--base00);
  color: var(--base04);
  font-family: inherit;
  font-size: 1rem;
  height: var(--s-5);
`;

export const SubmitButton = styled(Button)`
  width: fit-content;
`;
