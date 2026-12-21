import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { GENDERS, STATUSES } from '~constants';
import type { CharacterType } from '~types';

import { Detail } from './Detail';

const character: CharacterType = {
  id: 21,
  name: 'Aqua Rick',
  status: STATUSES.ALIVE,
  species: 'Humanoid',
  type: '',
  gender: GENDERS.MALE,
  origin: { name: 'unknown', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'rick.webp',
  episode: [],
  url: '',
  created: '',
};

describe('Detail', () => {
  it('shows the name, gender and location', () => {
    render(<Detail {...character} />);

    expect(screen.getByRole('heading', { name: 'Aqua Rick' })).toBeInTheDocument();
    expect(screen.getByText('Gender: Male')).toBeInTheDocument();
    expect(screen.getByText('Location: Citadel of Ricks')).toBeInTheDocument();
  });

  it('renders the image with the name as alt and the id on the wrapper', () => {
    const { container } = render(<Detail {...character} />);

    expect(screen.getByAltText('Aqua Rick')).toBeInTheDocument();
    expect(container.querySelector('#detail-21')).toBeInTheDocument();
  });
});
