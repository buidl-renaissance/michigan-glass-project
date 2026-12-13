import styled from 'styled-components';

export const Wrap = styled.div`
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
`;

export const Kicker = styled.p`
  margin: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.teal};
`;

export const PageTitle = styled.h1`
  margin: 10px 0 0;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-weight: 560;
  font-size: clamp(2.4rem, 6vw, 4.4rem);
  line-height: 0.96;
  letter-spacing: -0.03em;
`;

export const Lead = styled.p`
  margin: 16px 0 0;
  max-width: 42rem;
  font-size: 1.12rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.muted};
`;

export const Section = styled.section`
  padding: 72px 0;
`;

export const Prose = styled.div`
  display: grid;
  gap: 16px;
  max-width: 44rem;

  p {
    margin: 0;
  }
`;

export const TextLink = styled.a`
  color: ${({ theme }) => theme.teal};
  font-weight: 650;
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
`;

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 18px;
  border-radius: 999px;
  background: ${({ theme }) => theme.teal};
  color: #04211f;
  font-weight: 750;
  text-decoration: none;

  &:hover {
    filter: brightness(1.06);
  }
`;

export const Ghost = styled(Button)`
  background: transparent;
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.line};
`;

export const Photo = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
