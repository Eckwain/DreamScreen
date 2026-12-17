import styled from 'styled-components';
import { QUALITY_OPTIONS, getQualityLabel } from '../../constants';

export function QualityPicker({ value, onChange }) {
  return (
    <Wrapper>
      <Options>
        {QUALITY_OPTIONS.map((option) => {
          const active = option.value === value;
          return (
            <Option
              key={option.value}
              type="button"
              aria-pressed={active}
              aria-label={`${option.value} — ${option.label}`}
              $active={active}
              onClick={() => onChange(option.value)}
            >
              {option.value}
            </Option>
          );
        })}
      </Options>
      <Caption>
        <strong>{getQualityLabel(value)}</strong> · {value} из 5
      </Caption>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Options = styled.div`
  display: flex;
  gap: 8px;
`;

const Option = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme, $active }) => ($active ? theme.colors.onAccent : theme.colors.textSecondary)};
  background: ${({ theme, $active }) => ($active ? theme.colors.accent : 'transparent')};
  border: 1px solid ${({ theme, $active }) => ($active ? 'transparent' : theme.colors.border)};
  border-radius: ${({ theme }) => theme.radii.md};
  cursor: pointer;
  transition:
    background-color ${({ theme }) => theme.motion.fast},
    border-color ${({ theme }) => theme.motion.fast},
    color ${({ theme }) => theme.motion.fast},
    transform ${({ theme }) => theme.motion.fast};

  &:hover {
    color: ${({ theme, $active }) => ($active ? theme.colors.onAccent : theme.colors.text)};
    border-color: ${({ theme, $active }) => ($active ? 'transparent' : theme.colors.borderStrong)};
  }

  &:active {
    transform: scale(0.96);
  }
`;

const Caption = styled.p`
  font-size: 13px;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.textSecondary};

  strong {
    font-weight: 500;
    color: ${({ theme }) => theme.colors.text};
  }
`;
