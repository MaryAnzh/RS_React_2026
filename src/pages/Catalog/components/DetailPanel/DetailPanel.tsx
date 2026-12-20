import { useLoaderData, useMatch, useNavigate } from '@tanstack/react-router';

import { Button, Loader, Typography } from '~components';
import { ERROR, ROUTES, SUCCESS } from '~constants';

import { Detail } from '../Detail';

export function CharacterDetailPanel() {
  const navigate = useNavigate();
  const result = useLoaderData({ from: ROUTES.CHARACTER.path });
  const isLoading = useMatch({
    from: ROUTES.CHARACTER.path,
    select: (match) => Boolean(match.isFetching),
  });

  const handleClose = () => navigate({ to: ROUTES.CATALOG.path, search: (prev) => prev });

  return (
    <>
      {!isLoading && <Button text="Close" onClick={handleClose} colorVariant="ACCENT" />}
      {isLoading && <Loader />}
      {!isLoading && result.status === SUCCESS && <Detail {...result.data} />}
      {!isLoading && result.status === ERROR && (
        <Typography as="p" view="body-md">
          {result.error}
        </Typography>
      )}
    </>
  );
}
