import type { PaginationProps } from './types';
import { getPaginationItems } from './utils';
import * as Style from './styled';

export function Pagination({ page, onPageChange, totalPages, disabled, ...rest }: PaginationProps) {
  const isEmpty = totalPages < 1;

  const items = getPaginationItems(page, totalPages);
  return (
    <Style.PaginationWrap {...rest}>
      <Style.PaginationItem
        iconName="arrow"
        IconButton
        colorVariant="SECONDARY"
        aria-label="Предыдущая страница"
        disabled={page === 1 || disabled || isEmpty}
        onClick={() => onPageChange(page - 1)}
      />
      {items.map((item, index) =>
        item === 'ellipsis' ? (
          <Style.Ellipsis key={`ellipsis-${index}`}>…</Style.Ellipsis>
        ) : (
          <Style.PaginationItem
            key={item}
            text={String(item)}
            IconButton
            colorVariant={item === page ? 'ACCENT' : 'SECONDARY'}
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onPageChange(item)}
            blocked={item === page}
            disabled={disabled || isEmpty}
          />
        ),
      )}
      <Style.PaginationItem
        iconName="arrow"
        rotate={180}
        IconButton
        colorVariant="SECONDARY"
        aria-label="Следующая страница"
        disabled={page === totalPages || disabled || isEmpty}
        onClick={() => onPageChange(page + 1)}
      />
    </Style.PaginationWrap>
  );
}
