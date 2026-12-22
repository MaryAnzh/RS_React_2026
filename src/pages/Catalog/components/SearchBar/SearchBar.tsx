import { useState, type SubmitEvent } from 'react';
import { Button, Input } from '~components';
import { SearchBarWrap } from './styled';
import type { SearchBarProps } from './types';

export function SearchBar({ initialValue, onSubmit }: SearchBarProps) {
  const [draft, setDraft] = useState(initialValue);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(draft);
  };

  return (
    <SearchBarWrap onSubmit={handleSubmit}>
      <Input
        id="search"
        aria-label="Search by name"
        placeholder="Search characters..."
        value={draft}
        onChange={setDraft}
      />
      <Button iconName="search" colorVariant="ACCENT" type="submit" aria-label="Search" />
    </SearchBarWrap>
  );
}
