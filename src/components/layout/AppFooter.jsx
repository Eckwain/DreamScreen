import styled from 'styled-components';
import { Button } from '../ui/Button';

export function AppFooter({ onClear, disabled = false }) {
  return (
    <Footer>
      <Note>Данные хранятся только в вашем браузере</Note>
      <Button variant="ghost" size="sm" onClick={onClear} disabled={disabled}>
        Очистить все данные
      </Button>
    </Footer>
  );
}

const Footer = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const Note = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
`;
