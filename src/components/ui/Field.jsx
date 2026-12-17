import styled from 'styled-components';

export function Field({ label, htmlFor, error, hint, children }) {
  return (
    <FieldWrapper>
      {htmlFor ? <Label htmlFor={htmlFor}>{label}</Label> : <Label as="span">{label}</Label>}
      {children}
      {error ? (
        <ErrorText id={htmlFor ? `${htmlFor}-error` : undefined} role="alert">
          {error}
        </ErrorText>
      ) : (
        hint && <HintText>{hint}</HintText>
      )}
    </FieldWrapper>
  );
}

const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

const Label = styled.label`
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const ErrorText = styled.p`
  font-size: 12px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.dangerText};
`;

const HintText = styled.p`
  font-size: 12px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textMuted};
`;
