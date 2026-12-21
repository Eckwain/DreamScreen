import styled from 'styled-components';
import { getQualityLabel } from '../constants';
import { formatDuration } from '../utils/date';
import { getSleepMinutes } from '../utils/sleep';

export const DayDetails = ({ entry }) => {
  const sleepMinutes = getSleepMinutes(entry);

  return (
    <List>
      <Row>
        <Term>Окно сна</Term>
        <Value>
          {entry.bedtime} → {entry.wakeTime}
        </Value>
      </Row>
      <Row>
        <Term>Длительность сна</Term>
        <Value>{formatDuration(sleepMinutes)}</Value>
      </Row>
      <Row>
        <Term>Качество сна</Term>
        <Value>
          {getQualityLabel(entry.quality)} · {entry.quality} из 5
        </Value>
      </Row>
      <Row>
        <Term>Экранное время</Term>
        <Value $accent>{formatDuration(entry.screenMinutes)}</Value>
      </Row>
    </List>
  );
};

const List = styled.dl`
  display: flex;
  flex-direction: column;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 0;
`;

const Term = styled.dt`
  color: #777777;
`;

const Value = styled.dd`
  font-weight: 500;
  text-align: right;
  color: ${({ $accent }) => ($accent ? '#137bcc' : '#1f1f1f')};
`;
