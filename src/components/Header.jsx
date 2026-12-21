import styled from 'styled-components';

export const Header = () => (
  <Wrapper>
    <Title>DreamScreen</Title>
    <Subtitle>Дневник сна и экранного времени</Subtitle>
  </Wrapper>
);

const Wrapper = styled.header`
  margin-bottom: 24px;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
`;

const Subtitle = styled.p`
  margin-top: 4px;
  color: #8a8a8a;
`;
