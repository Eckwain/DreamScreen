import styled from 'styled-components';

export const Field = ({ label, htmlFor, error, children }) => (
  <Wrapper>
    {htmlFor ? <Label htmlFor={htmlFor}>{label}</Label> : <Label as="span">{label}</Label>}
    {children}
    {error && (
      <ErrorText id={`${htmlFor}-error`} role="alert">
        {error}
      </ErrorText>
    )}
  </Wrapper>
);

export const Input = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 10px;
  background: #ffffff;
  border: 1px solid #dcdcdc;
  border-radius: 8px;

  &::placeholder {
    color: #b5b5b5;
  }

  &:focus {
    outline: none;
    border-color: #137bcc;
  }

  &[aria-invalid='true'] {
    border-color: #d64545;
  }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

const Label = styled.label`
  font-size: 13px;
  color: #6b6b6b;
`;

const ErrorText = styled.p`
  font-size: 12px;
  color: #d64545;
`;
