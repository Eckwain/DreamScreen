import styled from 'styled-components';
import { formatMonthTitle } from '../../lib/date';
import { IconButton } from '../ui/IconButton';
import { ChevronLeftIcon, ChevronRightIcon } from '../ui/icons';

export function MonthNavigator({ year, month, onPrev, onNext }) {
  const title = formatMonthTitle(year, month);

  return (
    <Nav aria-label="Переключение месяцев">
      <IconButton aria-label="Предыдущий месяц" onClick={onPrev}>
        <ChevronLeftIcon />
      </IconButton>
      <MonthLabel as="h2" aria-live="polite">
        {title}
      </MonthLabel>
      <IconButton aria-label="Следующий месяц" onClick={onNext}>
        <ChevronRightIcon />
      </IconButton>
    </Nav>
  );
}

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const MonthLabel = styled.span`
  min-width: 176px;
  padding: 0 4px;
  font-size: 20px;
  font-weight: 500;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.text};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    min-width: 104px;
    font-size: 16px;
  }
`;
