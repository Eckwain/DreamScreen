import styled from 'styled-components';

export const Button = ({ variant = 'primary', type = 'button', children, ...props }) => (
  <StyledButton type={type} $variant={variant} {...props}>
    {children}
  </StyledButton>
);

const variants = {
  primary: `
    background: #137bcc;
    color: #ffffff;
    border-color: #137bcc;

    &:hover:not(:disabled) {
      background: #0f69b3;
    }
  `,
  secondary: `
    background: #ffffff;
    color: #1f1f1f;
    border-color: #dcdcdc;

    &:hover:not(:disabled) {
      background: #f5f5f5;
    }
  `,
  danger: `
    background: #ffffff;
    color: #d64545;
    border-color: #f0cccc;

    &:hover:not(:disabled) {
      background: #fdf3f3;
    }
  `,
};

const StyledButton = styled.button`
  height: 36px;
  padding: 0 16px;
  font-weight: 500;
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: 8px;

  ${({ $variant }) => variants[$variant]}

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;
