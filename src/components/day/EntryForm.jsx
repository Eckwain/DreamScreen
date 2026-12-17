import styled from 'styled-components';
import { Field } from '../ui/Field';
import { Input } from '../ui/Input';
import { QualityPicker } from '../ui/QualityPicker';

export function EntryForm({ values, errors, onChange }) {
  const describedBy = (id, error) => (error ? `${id}-error` : undefined);

  return (
    <Grid>
      <Field label="Отбой" htmlFor="bedtime" error={errors.bedtime}>
        <Input
          id="bedtime"
          name="bedtime"
          type="time"
          value={values.bedtime}
          onChange={(event) => onChange('bedtime', event.target.value)}
          aria-invalid={errors.bedtime ? true : undefined}
          aria-describedby={describedBy('bedtime', errors.bedtime)}
        />
      </Field>

      <Field label="Подъём" htmlFor="wakeTime" error={errors.wakeTime}>
        <Input
          id="wakeTime"
          name="wakeTime"
          type="time"
          value={values.wakeTime}
          onChange={(event) => onChange('wakeTime', event.target.value)}
          aria-invalid={errors.wakeTime ? true : undefined}
          aria-describedby={describedBy('wakeTime', errors.wakeTime)}
        />
      </Field>

      <FullWidth>
        <Field label="Качество сна">
          <QualityPicker
            value={values.quality}
            onChange={(quality) => onChange('quality', quality)}
          />
        </Field>
      </FullWidth>

      <FullWidth>
        <Field
          label="Экранное время"
          htmlFor="screen-hours"
          error={errors.screenTime}
          hint="Сколько суммарно провели в телефоне за день"
        >
          <ScreenInputs>
            <ScreenInput>
              <Input
                id="screen-hours"
                name="screenHours"
                inputMode="numeric"
                autoComplete="off"
                placeholder="0"
                value={values.screenHours}
                onChange={(event) => onChange('screenHours', event.target.value)}
                aria-invalid={errors.screenTime ? true : undefined}
                aria-describedby={describedBy('screen-hours', errors.screenTime)}
              />
              <Unit>ч</Unit>
            </ScreenInput>
            <ScreenInput>
              <Input
                id="screen-minutes"
                name="screenMinutes"
                inputMode="numeric"
                autoComplete="off"
                placeholder="0"
                value={values.screenMinutes}
                onChange={(event) => onChange('screenMinutes', event.target.value)}
              />
              <Unit>мин</Unit>
            </ScreenInput>
          </ScreenInputs>
        </Field>
      </FullWidth>
    </Grid>
  );
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    gap: 16px 12px;
  }
`;

const FullWidth = styled.div`
  grid-column: 1 / -1;
`;

const ScreenInputs = styled.div`
  display: flex;
  gap: 8px;
`;

const ScreenInput = styled.div`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  max-width: 144px;
`;

const Unit = styled.span`
  position: absolute;
  top: 50%;
  right: 12px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  pointer-events: none;
  transform: translateY(-50%);
`;
