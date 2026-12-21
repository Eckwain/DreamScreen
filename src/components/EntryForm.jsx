import { useState } from 'react';
import styled from 'styled-components';
import { QUALITY_OPTIONS, getQualityLabel } from '../constants';
import { useSaveEntry } from '../data/hooks/useEntries';
import { isValidTime } from '../utils/date';
import { parseScreenTime } from '../utils/sleep';
import { Button } from './Button';
import { Field, Input } from './Field';

export const EntryForm = ({ date, entry, onDone, onCancel }) => {
  const [values, setValues] = useState(() => ({
    bedtime: entry?.bedtime ?? '',
    wakeTime: entry?.wakeTime ?? '',
    quality: entry?.quality ?? 3,
    hours: String(Math.floor((entry?.screenMinutes ?? 0) / 60)),
    minutes: String((entry?.screenMinutes ?? 0) % 60),
  }));
  const [errors, setErrors] = useState({});
  const saveEntry = useSaveEntry();

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      if (name === 'bedtime' || name === 'wakeTime') {
        delete next.bedtime;
        delete next.wakeTime;
      }
      if (name === 'hours' || name === 'minutes') {
        delete next.screen;
      }
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!isValidTime(values.bedtime)) {
      nextErrors.bedtime = 'Укажите время отбоя';
    }
    if (!isValidTime(values.wakeTime)) {
      nextErrors.wakeTime = 'Укажите время подъёма';
    } else if (values.bedtime === values.wakeTime) {
      nextErrors.wakeTime = 'Подъём должен отличаться от отбоя';
    }

    const screen = parseScreenTime(values.hours, values.minutes);
    if (screen.error) {
      nextErrors.screen = screen.error;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    saveEntry.mutate(
      {
        date,
        bedtime: values.bedtime,
        wakeTime: values.wakeTime,
        quality: values.quality,
        screenMinutes: screen.value,
      },
      { onSuccess: onDone },
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Row>
        <Field label="Отбой" htmlFor="bedtime" error={errors.bedtime}>
          <Input
            id="bedtime"
            type="time"
            value={values.bedtime}
            onChange={(event) => setField('bedtime', event.target.value)}
            aria-invalid={Boolean(errors.bedtime)}
            aria-describedby={errors.bedtime ? 'bedtime-error' : undefined}
          />
        </Field>
        <Field label="Подъём" htmlFor="wakeTime" error={errors.wakeTime}>
          <Input
            id="wakeTime"
            type="time"
            value={values.wakeTime}
            onChange={(event) => setField('wakeTime', event.target.value)}
            aria-invalid={Boolean(errors.wakeTime)}
            aria-describedby={errors.wakeTime ? 'wakeTime-error' : undefined}
          />
        </Field>
      </Row>

      <Field label="Качество сна">
        <QualityRow>
          {QUALITY_OPTIONS.map((option) => (
            <QualityButton
              key={option.value}
              type="button"
              aria-pressed={option.value === values.quality}
              aria-label={`${option.value} — ${option.label}`}
              $active={option.value === values.quality}
              onClick={() => setField('quality', option.value)}
            >
              {option.value}
            </QualityButton>
          ))}
        </QualityRow>
        <QualityCaption>
          {getQualityLabel(values.quality)} · {values.quality} из 5
        </QualityCaption>
      </Field>

      <Field label="Экранное время" htmlFor="screen-hours" error={errors.screen}>
        <ScreenRow>
          <ScreenPart>
            <Input
              id="screen-hours"
              inputMode="numeric"
              autoComplete="off"
              placeholder="0"
              value={values.hours}
              onChange={(event) => setField('hours', event.target.value)}
              aria-invalid={Boolean(errors.screen)}
              aria-describedby={errors.screen ? 'screen-hours-error' : undefined}
            />
            <Unit>ч</Unit>
          </ScreenPart>
          <ScreenPart>
            <Input
              id="screen-minutes"
              inputMode="numeric"
              autoComplete="off"
              placeholder="0"
              value={values.minutes}
              onChange={(event) => setField('minutes', event.target.value)}
              aria-invalid={Boolean(errors.screen)}
            />
            <Unit>мин</Unit>
          </ScreenPart>
        </ScreenRow>
      </Field>

      {saveEntry.isError && <ErrorText>Не удалось сохранить запись</ErrorText>}

      <Actions>
        <Button type="submit" disabled={saveEntry.isPending}>
          {saveEntry.isPending ? 'Сохранение…' : 'Сохранить'}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={saveEntry.isPending}>
          Отмена
        </Button>
      </Actions>
    </form>
  );
};

const Row = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
`;

const QualityRow = styled.div`
  display: flex;
  gap: 8px;
`;

const QualityButton = styled.button`
  width: 40px;
  height: 40px;
  font-weight: 500;
  color: ${({ $active }) => ($active ? '#ffffff' : '#555555')};
  background: ${({ $active }) => ($active ? '#137bcc' : '#ffffff')};
  border: 1px solid ${({ $active }) => ($active ? '#137bcc' : '#dcdcdc')};
  border-radius: 8px;
`;

const QualityCaption = styled.p`
  font-size: 12px;
  color: #8a8a8a;
`;

const ScreenRow = styled.div`
  display: flex;
  gap: 16px;
`;

const ScreenPart = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  input {
    width: 64px;
    text-align: center;
  }
`;

const Unit = styled.span`
  font-size: 13px;
  color: #777777;
`;

const ErrorText = styled.p`
  font-size: 13px;
  color: #d64545;
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
`;
