import styled from 'styled-components';
import { Layout } from '@/components/Layout';
import { Kicker, Lead, PageTitle, Section, Wrap } from '@/components/ui';
import { experiences, festival2024, festivalIntro, holidays } from '@/content';

export default function ExperiencePage() {
  return (
    <Layout
      title="Festival"
      description="A three-day glass, art, and music festival at the Russell Industrial Center in Detroit."
    >
      <Section>
        <Wrap>
          <Kicker>Experience</Kicker>
          <PageTitle>Glass, music, and art.</PageTitle>
          <Lead>{festivalIntro}</Lead>
          <When>
            <strong>{festival2024.title}</strong>
            <span>
              {festival2024.when}
              <br />
              {festival2024.where}
            </span>
            <span>{festival2024.note}</span>
          </When>
        </Wrap>
      </Section>
      {experiences.map((item, index) => (
        <Block key={item.title} $alt={index % 2 === 1}>
          <Wrap>
            <Row $flip={index % 2 === 1}>
              <img src={item.image} alt={item.alt} />
              <div>
                <Kicker>{item.kicker}</Kicker>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
            </Row>
          </Wrap>
        </Block>
      ))}
      <Section>
        <Wrap>
          <Kicker>Holiday market</Kicker>
          <h2>Grateful gatherings</h2>
          <Markets>
            {holidays.map((item) => (
              <article key={item.year}>
                <Kicker>{item.year}</Kicker>
                <p>{item.text}</p>
              </article>
            ))}
          </Markets>
        </Wrap>
      </Section>
    </Layout>
  );
}

const When = styled.div`
  display: grid;
  gap: 8px;
  margin-top: 28px;
  max-width: 40rem;
  padding: 18px 20px;
  border-left: 3px solid ${({ theme }) => theme.teal};

  span {
    color: ${({ theme }) => theme.muted};
  }
`;

const Block = styled.section<{ $alt?: boolean }>`
  padding: 28px 0;
  background: ${({ $alt, theme }) => ($alt ? theme.surface : 'transparent')};

  h2 {
    margin: 8px 0 10px;
    font-family: ${({ theme }) => theme.fontDisplay};
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 560;
    letter-spacing: -0.03em;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.muted};
    max-width: 38rem;
  }
`;

const Row = styled.div<{ $flip?: boolean }>`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 28px;
  align-items: center;
  direction: ${({ $flip }) => ($flip ? 'rtl' : 'ltr')};

  > * {
    direction: ltr;
  }

  img {
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    border-radius: 16px;
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    direction: ltr;
  }
`;

const Markets = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 16px;

  h2 {
    margin-top: 0;
  }

  article {
    padding: 18px;
    border: 1px solid ${({ theme }) => theme.line};
    border-radius: 14px;
  }

  p {
    color: ${({ theme }) => theme.muted};
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;
