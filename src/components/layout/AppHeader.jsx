import styled, { useTheme } from 'styled-components';
import { formatDateLong, toISODate } from '../../lib/date';

function BrandMark() {
  const theme = useTheme();
  return (
    <svg width="28" height="16" viewBox="0 0 28 16" fill="none" aria-hidden="true">
      <rect x="0.5" y="4.5" width="27" height="7" rx="3.5" stroke="currentColor" strokeOpacity="0.32" />
      <rect x="3" y="6.75" width="12" height="2.5" rx="1.25" fill={theme.colors.moon} />
      <rect x="17" y="6.75" width="6" height="2.5" rx="1.25" fill={theme.colors.accent} />
    </svg>
  );
}

export function AppHeader() {
  const todayLabel = `Сегодня, ${formatDateLong(toISODate(new Date()))}`;

  return (
    <Header>
      <Inner>
        <Brand>
          <Mark>
            <BrandMark />
          </Mark>
          <Name>DreamScreen</Name>
          <Tagline>Дневник сна и экранного времени</Tagline>
        </Brand>
        <Today>{todayLabel}</Today>
      </Inner>
    </Header>
  );
}

const Header = styled.header`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  height: 64px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.pagePadding};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    height: 56px;
    padding: 0 16px;
  }
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`;

const Mark = styled.span`
  display: flex;
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Name = styled.span`
  font-size: 17px;
  font-weight: 500;
  line-height: 1;
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
`;

const Tagline = styled.span`
  margin-left: 8px;
  font-size: 13px;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    display: none;
  }
`;

const Today = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    display: none;
  }
`;
