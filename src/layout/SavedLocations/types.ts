import type { Dispatch } from 'react';
import type { SavedLocationsAction } from '~state';
import type { SavedLocation } from '~types';

export type SavedLocationsProps = {
  locations: SavedLocation[];
  dispatch: Dispatch<SavedLocationsAction>;
};
