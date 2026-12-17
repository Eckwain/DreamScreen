import styled from 'styled-components';

const CardRoot = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
`;

const CardHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
  padding: 20px 24px 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    gap: 8px 12px;
    padding: 16px 16px 0;
  }
`;

const CardEyebrow = styled.p`
  margin-bottom: 4px;
  font-size: 12px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const CardTitle = styled.h2`
  font-size: 18px;
  font-weight: 500;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.text};
`;

const CardActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const CardBody = styled.div`
  padding: 20px 24px 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 16px;
  }
`;

const CardFooter = styled.footer`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 24px 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: 0 16px 20px;
  }
`;

export function Card({ children, ...rest }) {
  return <CardRoot {...rest}>{children}</CardRoot>;
}

Card.Header = CardHeader;
Card.Eyebrow = CardEyebrow;
Card.Title = CardTitle;
Card.Actions = CardActions;
Card.Body = CardBody;
Card.Footer = CardFooter;
