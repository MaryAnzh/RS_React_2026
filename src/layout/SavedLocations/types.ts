import type { SavedLocation } from '~types';

export type SavedLocationsProps = {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
};
