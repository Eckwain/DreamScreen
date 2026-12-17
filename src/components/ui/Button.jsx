import styled, { css } from 'styled-components';

const variantStyles = {
  primary: css`
    background: ${({ theme }) => theme.colors.primaryButton};
    color: ${({ theme }) => theme.colors.onPrimary};

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.primaryButtonHover};
    }
  `,
  secondary: css`
    background: ${({ theme }) => theme.colors.raised};
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.border};

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.raisedHover};
      border-color: ${({ theme }) => theme.colors.borderStrong};
    }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.raised};
      color: ${({ theme }) => theme.colors.text};
    }
  `,
  danger: css`
    background: ${({ theme }) => theme.colors.dangerSoft};
    color: ${({ theme }) => theme.colors.dangerText};
    border-color: ${({ theme }) => theme.colors.dangerBorder};

    &:hover:not(:disabled) {
      background: rgba(229, 72, 77, 0.2);
      border-color: rgba(229, 72, 77, 0.4);
    }
  `,
};

export function Button({ variant = 'primary', size = 'md', children, type = 'button', ...rest }) {
  return (
    <StyledButton type={type} $variant={variant} $size={size} {...rest}>
      {children}
    </StyledButton>
  );
}

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: ${({ $size }) => ($size === 'sm' ? '32px' : '36px')};
  padding: 0 ${({ $size }) => ($size === 'sm' ? '12px' : '16px')};
  font-size: ${({ $size }) => ($size === 'sm' ? '13px' : '14px')};
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.md};
  cursor: pointer;
  transition:
    background-color ${({ theme }) => theme.motion.fast},
    color ${({ theme }) => theme.motion.fast},
    border-color ${({ theme }) => theme.motion.fast},
    transform ${({ theme }) => theme.motion.fast};

  ${({ $variant }) => variantStyles[$variant] ?? variantStyles.primary}

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
