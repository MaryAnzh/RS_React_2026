import { useLoaderData, useMatch, useNavigate } from '@tanstack/react-router';

import { Button, Loader, Typography } from '~components';
import { ERROR, ROUTES, SUCCESS } from '~constants';

import { Detail } from '../Detail';
import { DetailPanelContent, DetailPanelWrap } from './styled';

export function CharacterDetailPanel() {
  const navigate = useNavigate();
  const result = useLoaderData({ from: ROUTES.CHARACTER.path });
  const isLoading = useMatch({
    from: ROUTES.CHARACTER.path,
    select: (match) => Boolean(match.isFetching),
  });

  const handleClose = () => navigate({ to: ROUTES.CATALOG.path, search: (prev) => prev });

  return (
    <DetailPanelWrap>
      {isLoading && <Loader />}
      {!isLoading && result.status === SUCCESS && (
        <DetailPanelContent>
          <Button iconName="close" onClick={handleClose} colorVariant="SECONDARY" IconButton />
          <Detail {...result.data} />
          <Button text="close" buttonWidth="auto" onClick={handleClose} colorVariant="ACCENT" />
        </DetailPanelContent>
      )}
      {!isLoading && result.status === ERROR && (
        <Typography as="p" view="body-md">
          {result.error}
        </Typography>
      )}
    </DetailPanelWrap>
  );
}
