import type { CharacterType } from '~types';

export type CardProps = Pick<CharacterType, 'id' | 'image' | 'name' | 'gender' | 'location'>;
