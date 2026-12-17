import styled from 'styled-components';

export function EmptyState({ icon, title, description, action }) {
  return (
    <Wrapper>
      {icon && <IconSlot>{icon}</IconSlot>}
      <Title>{title}</Title>
      {description && <Description>{description}</Description>}
      {action && <Action>{action}</Action>}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 0 4px;
`;

const IconSlot = styled.div`
  display: flex;
  margin-bottom: 4px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Title = styled.p`
  font-size: 16px;
  font-weight: 500;
  line-height: 1.35;
  color: ${({ theme }) => theme.colors.text};
`;

const Description = styled.p`
  max-width: 320px;
  font-size: 13px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Action = styled.div`
  margin-top: 8px;
`;
