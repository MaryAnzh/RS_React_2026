import { Button } from '~components';

import type { PaginationProps } from './types';
import { getPaginationItems } from './utils';
import * as Style from './styled';

export function Pagination({ page, onPageChange, totalPages, ...rest }: PaginationProps) {
  if (totalPages < 1) return null;

  const items = getPaginationItems(page, totalPages);

  return (
    <Style.PaginationWrap {...rest}>
      <Button
        iconName="arrow"
        IconButton
        colorVariant="SECONDARY"
        aria-label="Предыдущая страница"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      />
      {items.map((item, index) =>
        item === 'ellipsis' ? (
          <Style.Ellipsis key={`ellipsis-${index}`}>…</Style.Ellipsis>
        ) : (
          <Button
            key={item}
            text={String(item)}
            IconButton
            colorVariant={item === page ? 'ACCENT' : 'SECONDARY'}
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onPageChange(item)}
            blocked={item === page}
          />
        ),
      )}
      <Button
        iconName="arrow"
        rotate={180}
        IconButton
        colorVariant="SECONDARY"
        aria-label="Следующая страница"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      />
    </Style.PaginationWrap>
  );
}
