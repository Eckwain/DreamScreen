import styled from 'styled-components';

export function StatCard({ label, value, hint }) {
  return (
    <Wrapper>
      <Label>{label}</Label>
      <Value>{value}</Value>
      {hint && <Hint>{hint}</Hint>}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const Label = styled.p`
  font-size: 13px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Value = styled.p`
  margin-top: 8px;
  font-size: 28px;
  font-weight: 500;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.text};
`;

const Hint = styled.p`
  margin-top: 8px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textMuted};
`;
