import styled from 'styled-components';

export function Alert({ children }) {
  return <AlertRoot role="alert">{children}</AlertRoot>;
}

const AlertRoot = styled.div`
  padding: 12px;
  font-size: 13px;
  line-height: 1.45;
  color: ${({ theme }) => theme.colors.dangerText};
  background: ${({ theme }) => theme.colors.dangerSoft};
  border: 1px solid ${({ theme }) => theme.colors.dangerBorder};
  border-radius: ${({ theme }) => theme.radii.sm};
`;
